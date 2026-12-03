import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const FormatComplexitySchema = Schema.Struct({
  lodHint: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
    }),
  ),
  triangleCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The estimated number of triangles.' }),
  ),
}).annotate({ description: 'Information on the complexity of this Format.' })

export type FormatComplexity = Schema.Schema.Type<typeof FormatComplexitySchema>

export const FileSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
    }),
  ),
  relativePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL where the file data can be retrieved.' }),
  ),
}).annotate({
  description: 'Represents a file in Poly, which can be a root, resource, or thumbnail file.',
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FormatSchema = Schema.Struct({
  formatComplexity: Schema.optionalKey(
    FormatComplexitySchema.annotate({
      description: 'Complexity stats about this representation of the asset.',
    }),
  ),
  formatType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description:
        'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
    }),
  ),
  root: Schema.optionalKey(
    FileSchema.annotate({
      description:
        'The root of the file hierarchy. This will always be populated. For some format_types - such as `TILT`, which are self-contained - this is all of the data. Other types - such as `OBJ` - often reference other data elements. These are contained in the resources field.',
    }),
  ),
}).annotate({
  description:
    'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
})

export type Format = Schema.Schema.Type<typeof FormatSchema>

export const QuaternionSchema = Schema.Struct({
  w: Schema.optionalKey(Schema.Number.annotate({ description: 'The scalar component.' })),
  x: Schema.optionalKey(Schema.Number.annotate({ description: 'The x component.' })),
  y: Schema.optionalKey(Schema.Number.annotate({ description: 'The y component.' })),
  z: Schema.optionalKey(Schema.Number.annotate({ description: 'The z component.' })),
}).annotate({
  description:
    'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
})

export type Quaternion = Schema.Schema.Type<typeof QuaternionSchema>

export const PresentationParamsSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
    }),
  ),
  colorSpace: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'LINEAR', 'GAMMA']).annotate({
      description:
        "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
    }),
  ),
  orientingRotation: Schema.optionalKey(
    QuaternionSchema.annotate({
      description:
        'A rotation that should be applied to the object root to make it upright. More precisely, this quaternion transforms from "object space" (the space in which the object is defined) to "presentation space", a coordinate system where +Y is up, +X is right, -Z is forward. For example, if the object is the Eiffel Tower, in its local coordinate system the object might be laid out such that the base of the tower is on the YZ plane and the tip of the tower is towards positive X. In this case this quaternion would specify a rotation (of 90 degrees about the Z axis) such that in the presentation space the base of the tower is aligned with the XZ plane, and the tip of the tower lies towards +Y. This rotation is unrelated to the object\'s pose in the web preview, which is just a camera position setting and is *not* reflected in this rotation. Please note: this is applicable only to the gLTF.',
    }),
  ),
}).annotate({
  description:
    'Hints for displaying the asset, based on information available when the asset was uploaded.',
})

export type PresentationParams = Schema.Schema.Type<typeof PresentationParamsSchema>

export const RemixInfoSchema = Schema.Struct({
  sourceAsset: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
    }),
  ),
}).annotate({
  description:
    'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
})

export type RemixInfo = Schema.Schema.Type<typeof RemixInfoSchema>

export const AssetSchema = Schema.Struct({
  authorName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The human-readable description, set by the asset's author.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The human-readable name, set by the asset's author." }),
  ),
  formats: Schema.optionalKey(
    Schema.Array(FormatSchema).annotate({
      description: 'A list of Formats where each format describes one representation of the asset.',
    }),
  ),
  isCurated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this asset has been curated by the Poly team.',
    }),
  ),
  license: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'CREATIVE_COMMONS_BY', 'ALL_RIGHTS_RESERVED']).annotate({
      description:
        'The license under which the author has made the asset available for use, if any.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the asset in the form: `assets/{ASSET_ID}`.',
    }),
  ),
  presentationParams: Schema.optionalKey(
    PresentationParamsSchema.annotate({
      description:
        'Hints for displaying the asset. Note that these parameters are not immutable; the author of an asset may change them post-publication.',
    }),
  ),
  remixInfo: Schema.optionalKey(
    RemixInfoSchema.annotate({ description: 'The remix info for the asset.' }),
  ),
  thumbnail: Schema.optionalKey(
    FileSchema.annotate({ description: 'The thumbnail image for the asset.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.Literals(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'UNLISTED', 'PUBLIC']).annotate({
      description: 'The visibility of the asset and who can access it.',
    }),
  ),
}).annotate({
  description:
    'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const ImageErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'INVALID_IMAGE',
      'IMAGE_TOO_BIG',
      'WRONG_IMAGE_TYPE',
    ]).annotate({
      description: 'The type of image error encountered. Optional for older image errors.',
    }),
  ),
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file path in the import of the image that was rejected.',
    }),
  ),
}).annotate({ description: 'A message resulting from reading an image file.' })

export type ImageError = Schema.Schema.Type<typeof ImageErrorSchema>

export const ObjParseErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'INCONSISTENT_VERTEX_REFS',
      'INVALID_COMMAND',
      'INVALID_NUMBER',
      'INVALID_VERTEX_REF',
      'MISSING_GEOMETRIC_VERTEX',
      'MISSING_TOKEN',
      'TOO_FEW_DIMENSIONS',
      'TOO_FEW_VERTICES',
      'TOO_MANY_DIMENSIONS',
      'UNSUPPORTED_COMMAND',
      'UNUSED_TOKENS',
      'VERTEX_NOT_FOUND',
      'NUMBER_OUT_OF_RANGE',
      'INVALID_VALUE',
      'INVALID_TEXTURE_OPTION',
      'TOO_MANY_PROBLEMS',
      'MISSING_FILE_NAME',
      'FILE_NOT_FOUND',
      'UNKNOWN_MATERIAL',
      'NO_MATERIAL_DEFINED',
      'INVALID_SMOOTHING_GROUP',
      'MISSING_VERTEX_COLORS',
      'FILE_SUBSTITUTION',
      'LINE_TOO_LONG',
      'INVALID_FILE_PATH',
    ]).annotate({ description: 'The type of problem found (required).' }),
  ),
  endIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ending character index at which the problem was found.',
    }),
  ),
  filePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file path in which the problem was found.' }),
  ),
  line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
    }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Line number at which the problem was found.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The starting character index at which the problem was found.',
    }),
  ),
}).annotate({ description: 'Details of an error resulting from parsing an OBJ file' })

export type ObjParseError = Schema.Schema.Type<typeof ObjParseErrorSchema>

export const AssetImportMessageSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'NO_IMPORTABLE_FILE',
      'EMPTY_MODEL',
      'OBJ_PARSE_ERROR',
      'EXPIRED',
      'IMAGE_ERROR',
      'EXTRA_FILES_WITH_ARCHIVE',
      'DEFAULT_MATERIALS',
      'FATAL_ERROR',
      'INVALID_ELEMENT_TYPE',
    ]).annotate({ description: 'The code associated with this message.' }),
  ),
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional file path. Only present for those error codes that specify it.',
    }),
  ),
  imageError: Schema.optionalKey(
    ImageErrorSchema.annotate({
      description: 'An optional image error. Only present for INVALID_IMAGE_FILE.',
    }),
  ),
  objParseError: Schema.optionalKey(
    ObjParseErrorSchema.annotate({
      description: 'An optional OBJ parse error. Only present for OBJ_PARSE_ERROR.',
    }),
  ),
}).annotate({ description: 'A message generated by the asset import process.' })

export type AssetImportMessage = Schema.Schema.Type<typeof AssetImportMessageSchema>

export const ListAssetsResponseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description: 'A list of assets that match the criteria specified in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of assets in the list, without pagination.',
    }),
  ),
}).annotate({ description: 'A response message from a request to list.' })

export type ListAssetsResponse = Schema.Schema.Type<typeof ListAssetsResponseSchema>

export const ListLikedAssetsResponseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description: 'A list of assets that match the criteria specified in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of assets in the list, without pagination.',
    }),
  ),
}).annotate({ description: 'A response message from a request to list.' })

export type ListLikedAssetsResponse = Schema.Schema.Type<typeof ListLikedAssetsResponseSchema>

export const UserAssetSchema = Schema.Struct({
  asset: Schema.optionalKey(AssetSchema.annotate({ description: 'An Asset.' })),
}).annotate({ description: "Data about the user's asset." })

export type UserAsset = Schema.Schema.Type<typeof UserAssetSchema>

export const ListUserAssetsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of assets in the list, without pagination.',
    }),
  ),
  userAssets: Schema.optionalKey(
    Schema.Array(UserAssetSchema).annotate({
      description: 'A list of UserAssets matching the request.',
    }),
  ),
}).annotate({ description: 'A response message from a request to list.' })

export type ListUserAssetsResponse = Schema.Schema.Type<typeof ListUserAssetsResponseSchema>

export const StartAssetImportResponseSchema = Schema.Struct({
  assetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
    }),
  ),
  assetImportId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the asset import.' }),
  ),
  assetImportMessages: Schema.optionalKey(
    Schema.Array(AssetImportMessageSchema).annotate({
      description:
        'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
    }),
  ),
  publishUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The publish URL for the asset.' }),
  ),
}).annotate({
  description:
    'A response message from a request to startImport. This is returned in the response field of the Operation.',
})

export type StartAssetImportResponse = Schema.Schema.Type<typeof StartAssetImportResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1AssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(Schema.String),
      curated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      format: Schema.optionalKey(Schema.String),
      keywords: Schema.optionalKey(Schema.String),
      maxComplexity: Schema.optionalKey(
        Schema.Literals(['COMPLEXITY_UNSPECIFIED', 'COMPLEX', 'MEDIUM', 'SIMPLE']),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAssetsResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getV1NameAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      visibility: Schema.optionalKey(
        Schema.Literals(['VISIBILITY_UNSPECIFIED', 'PUBLISHED', 'PRIVATE']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUserAssetsResponseSchema),
})

export const getV1NameLikedassetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLikedAssetsResponseSchema),
})
