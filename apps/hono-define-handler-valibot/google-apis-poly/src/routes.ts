import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FormatComplexitySchema = v.pipe(
  v.partial(
    v.object({
      lodHint: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
        ),
      ),
      triangleCount: v.pipe(v.string(), v.description('The estimated number of triangles.')),
    }),
  ),
  v.description('Information on the complexity of this Format.'),
)

export type FormatComplexity = v.InferOutput<typeof FormatComplexitySchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(
        v.string(),
        v.description(
          'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
        ),
      ),
      relativePath: v.pipe(
        v.string(),
        v.description(
          'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
        ),
      ),
      url: v.pipe(v.string(), v.description('The URL where the file data can be retrieved.')),
    }),
  ),
  v.description('Represents a file in Poly, which can be a root, resource, or thumbnail file.'),
)

export type File = v.InferOutput<typeof FileSchema>

export const FormatSchema = v.pipe(
  v.partial(
    v.object({
      formatComplexity: v.pipe(
        FormatComplexitySchema,
        v.description('Complexity stats about this representation of the asset.'),
      ),
      formatType: v.pipe(
        v.string(),
        v.description(
          'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
        ),
      ),
      resources: v.pipe(
        v.array(FileSchema),
        v.description(
          'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
        ),
      ),
      root: v.pipe(
        FileSchema,
        v.description(
          'The root of the file hierarchy. This will always be populated. For some format_types - such as `TILT`, which are self-contained - this is all of the data. Other types - such as `OBJ` - often reference other data elements. These are contained in the resources field.',
        ),
      ),
    }),
  ),
  v.description(
    'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
  ),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const QuaternionSchema = v.pipe(
  v.partial(
    v.object({
      w: v.pipe(v.number(), v.description('The scalar component.')),
      x: v.pipe(v.number(), v.description('The x component.')),
      y: v.pipe(v.number(), v.description('The y component.')),
      z: v.pipe(v.number(), v.description('The z component.')),
    }),
  ),
  v.description(
    'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
  ),
)

export type Quaternion = v.InferOutput<typeof QuaternionSchema>

export const PresentationParamsSchema = v.pipe(
  v.partial(
    v.object({
      backgroundColor: v.pipe(
        v.string(),
        v.description(
          "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
        ),
      ),
      colorSpace: v.pipe(
        v.picklist(['UNKNOWN', 'LINEAR', 'GAMMA']),
        v.description(
          "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
        ),
      ),
      orientingRotation: v.pipe(
        QuaternionSchema,
        v.description(
          'A rotation that should be applied to the object root to make it upright. More precisely, this quaternion transforms from "object space" (the space in which the object is defined) to "presentation space", a coordinate system where +Y is up, +X is right, -Z is forward. For example, if the object is the Eiffel Tower, in its local coordinate system the object might be laid out such that the base of the tower is on the YZ plane and the tip of the tower is towards positive X. In this case this quaternion would specify a rotation (of 90 degrees about the Z axis) such that in the presentation space the base of the tower is aligned with the XZ plane, and the tip of the tower lies towards +Y. This rotation is unrelated to the object\'s pose in the web preview, which is just a camera position setting and is *not* reflected in this rotation. Please note: this is applicable only to the gLTF.',
        ),
      ),
    }),
  ),
  v.description(
    'Hints for displaying the asset, based on information available when the asset was uploaded.',
  ),
)

export type PresentationParams = v.InferOutput<typeof PresentationParamsSchema>

export const RemixInfoSchema = v.pipe(
  v.partial(
    v.object({
      sourceAsset: v.pipe(
        v.array(v.string()),
        v.description(
          'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
        ),
      ),
    }),
  ),
  v.description(
    'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
  ),
)

export type RemixInfo = v.InferOutput<typeof RemixInfoSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.object({
      authorName: v.pipe(
        v.string(),
        v.description(
          "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description("The human-readable description, set by the asset's author."),
      ),
      displayName: v.pipe(
        v.string(),
        v.description("The human-readable name, set by the asset's author."),
      ),
      formats: v.pipe(
        v.array(FormatSchema),
        v.description(
          'A list of Formats where each format describes one representation of the asset.',
        ),
      ),
      isCurated: v.pipe(
        v.boolean(),
        v.description('Whether this asset has been curated by the Poly team.'),
      ),
      license: v.pipe(
        v.picklist(['UNKNOWN', 'CREATIVE_COMMONS_BY', 'ALL_RIGHTS_RESERVED']),
        v.description(
          'The license under which the author has made the asset available for use, if any.',
        ),
      ),
      metadata: v.pipe(
        v.string(),
        v.description(
          "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The unique identifier for the asset in the form: `assets/{ASSET_ID}`.'),
      ),
      presentationParams: v.pipe(
        PresentationParamsSchema,
        v.description(
          'Hints for displaying the asset. Note that these parameters are not immutable; the author of an asset may change them post-publication.',
        ),
      ),
      remixInfo: v.pipe(RemixInfoSchema, v.description('The remix info for the asset.')),
      thumbnail: v.pipe(FileSchema, v.description('The thumbnail image for the asset.')),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
        ),
      ),
      visibility: v.pipe(
        v.picklist(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'UNLISTED', 'PUBLIC']),
        v.description('The visibility of the asset and who can access it.'),
      ),
    }),
  ),
  v.description(
    'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
  ),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const ImageErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist(['CODE_UNSPECIFIED', 'INVALID_IMAGE', 'IMAGE_TOO_BIG', 'WRONG_IMAGE_TYPE']),
        v.description('The type of image error encountered. Optional for older image errors.'),
      ),
      filePath: v.pipe(
        v.string(),
        v.description('The file path in the import of the image that was rejected.'),
      ),
    }),
  ),
  v.description('A message resulting from reading an image file.'),
)

export type ImageError = v.InferOutput<typeof ImageErrorSchema>

export const ObjParseErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of problem found (required).'),
      ),
      endIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ending character index at which the problem was found.'),
      ),
      filePath: v.pipe(v.string(), v.description('The file path in which the problem was found.')),
      line: v.pipe(
        v.string(),
        v.description(
          'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
        ),
      ),
      lineNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Line number at which the problem was found.'),
      ),
      startIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The starting character index at which the problem was found.'),
      ),
    }),
  ),
  v.description('Details of an error resulting from parsing an OBJ file'),
)

export type ObjParseError = v.InferOutput<typeof ObjParseErrorSchema>

export const AssetImportMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('The code associated with this message.'),
      ),
      filePath: v.pipe(
        v.string(),
        v.description('An optional file path. Only present for those error codes that specify it.'),
      ),
      imageError: v.pipe(
        ImageErrorSchema,
        v.description('An optional image error. Only present for INVALID_IMAGE_FILE.'),
      ),
      objParseError: v.pipe(
        ObjParseErrorSchema,
        v.description('An optional OBJ parse error. Only present for OBJ_PARSE_ERROR.'),
      ),
    }),
  ),
  v.description('A message generated by the asset import process.'),
)

export type AssetImportMessage = v.InferOutput<typeof AssetImportMessageSchema>

export const ListAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(
        v.array(AssetSchema),
        v.description('A list of assets that match the criteria specified in the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of assets in the list, without pagination.'),
      ),
    }),
  ),
  v.description('A response message from a request to list.'),
)

export type ListAssetsResponse = v.InferOutput<typeof ListAssetsResponseSchema>

export const ListLikedAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(
        v.array(AssetSchema),
        v.description('A list of assets that match the criteria specified in the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of assets in the list, without pagination.'),
      ),
    }),
  ),
  v.description('A response message from a request to list.'),
)

export type ListLikedAssetsResponse = v.InferOutput<typeof ListLikedAssetsResponseSchema>

export const UserAssetSchema = v.pipe(
  v.partial(v.object({ asset: v.pipe(AssetSchema, v.description('An Asset.')) })),
  v.description("Data about the user's asset."),
)

export type UserAsset = v.InferOutput<typeof UserAssetSchema>

export const ListUserAssetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
        ),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of assets in the list, without pagination.'),
      ),
      userAssets: v.pipe(
        v.array(UserAssetSchema),
        v.description('A list of UserAssets matching the request.'),
      ),
    }),
  ),
  v.description('A response message from a request to list.'),
)

export type ListUserAssetsResponse = v.InferOutput<typeof ListUserAssetsResponseSchema>

export const StartAssetImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      assetId: v.pipe(
        v.string(),
        v.description(
          'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
        ),
      ),
      assetImportId: v.pipe(v.string(), v.description('The id of the asset import.')),
      assetImportMessages: v.pipe(
        v.array(AssetImportMessageSchema),
        v.description(
          'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
        ),
      ),
      publishUrl: v.pipe(v.string(), v.description('The publish URL for the asset.')),
    }),
  ),
  v.description(
    'A response message from a request to startImport. This is returned in the response field of the Operation.',
  ),
)

export type StartAssetImportResponse = v.InferOutput<typeof StartAssetImportResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1AssetsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      category: v.string(),
      curated: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      format: v.string(),
      keywords: v.string(),
      maxComplexity: v.picklist(['COMPLEXITY_UNSPECIFIED', 'COMPLEX', 'MEDIUM', 'SIMPLE']),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAssetsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AssetSchema,
})

export const getV1NameAssetsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      visibility: v.picklist(['VISIBILITY_UNSPECIFIED', 'PUBLISHED', 'PRIVATE']),
    }),
  ),
  response: ListUserAssetsResponseSchema,
})

export const getV1NameLikedassetsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLikedAssetsResponseSchema,
})
