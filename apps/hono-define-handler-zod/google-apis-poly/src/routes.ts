import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FormatComplexitySchema = z
  .object({
    lodHint: z
      .int32()
      .meta({
        description:
          'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
      })
      .exactOptional(),
    triangleCount: z
      .string()
      .meta({ description: 'The estimated number of triangles.' })
      .exactOptional(),
  })
  .meta({ description: 'Information on the complexity of this Format.' })

export type FormatComplexity = z.infer<typeof FormatComplexitySchema>

export const FileSchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description:
          'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
      })
      .exactOptional(),
    relativePath: z
      .string()
      .meta({
        description:
          'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL where the file data can be retrieved.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a file in Poly, which can be a root, resource, or thumbnail file.',
  })

export type File = z.infer<typeof FileSchema>

export const FormatSchema = z
  .object({
    formatComplexity: FormatComplexitySchema.meta({
      description: 'Complexity stats about this representation of the asset.',
    }).exactOptional(),
    formatType: z
      .string()
      .meta({
        description:
          'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
      })
      .exactOptional(),
    resources: z
      .array(FileSchema)
      .meta({
        description:
          'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
      })
      .exactOptional(),
    root: FileSchema.meta({
      description:
        'The root of the file hierarchy. This will always be populated. For some format_types - such as `TILT`, which are self-contained - this is all of the data. Other types - such as `OBJ` - often reference other data elements. These are contained in the resources field.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
  })

export type Format = z.infer<typeof FormatSchema>

export const QuaternionSchema = z
  .object({
    w: z.number().meta({ description: 'The scalar component.' }).exactOptional(),
    x: z.number().meta({ description: 'The x component.' }).exactOptional(),
    y: z.number().meta({ description: 'The y component.' }).exactOptional(),
    z: z.number().meta({ description: 'The z component.' }).exactOptional(),
  })
  .meta({
    description:
      'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
  })

export type Quaternion = z.infer<typeof QuaternionSchema>

export const PresentationParamsSchema = z
  .object({
    backgroundColor: z
      .string()
      .meta({
        description:
          "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
      })
      .exactOptional(),
    colorSpace: z
      .enum(['UNKNOWN', 'LINEAR', 'GAMMA'])
      .meta({
        description:
          "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
      })
      .exactOptional(),
    orientingRotation: QuaternionSchema.meta({
      description:
        'A rotation that should be applied to the object root to make it upright. More precisely, this quaternion transforms from "object space" (the space in which the object is defined) to "presentation space", a coordinate system where +Y is up, +X is right, -Z is forward. For example, if the object is the Eiffel Tower, in its local coordinate system the object might be laid out such that the base of the tower is on the YZ plane and the tip of the tower is towards positive X. In this case this quaternion would specify a rotation (of 90 degrees about the Z axis) such that in the presentation space the base of the tower is aligned with the XZ plane, and the tip of the tower lies towards +Y. This rotation is unrelated to the object\'s pose in the web preview, which is just a camera position setting and is *not* reflected in this rotation. Please note: this is applicable only to the gLTF.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Hints for displaying the asset, based on information available when the asset was uploaded.',
  })

export type PresentationParams = z.infer<typeof PresentationParamsSchema>

export const RemixInfoSchema = z
  .object({
    sourceAsset: z
      .array(z.string())
      .meta({
        description: 'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
  })

export type RemixInfo = z.infer<typeof RemixInfoSchema>

export const AssetSchema = z
  .object({
    authorName: z
      .string()
      .meta({
        description:
          "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The human-readable description, set by the asset's author." })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: "The human-readable name, set by the asset's author." })
      .exactOptional(),
    formats: z
      .array(FormatSchema)
      .meta({
        description:
          'A list of Formats where each format describes one representation of the asset.',
      })
      .exactOptional(),
    isCurated: z
      .boolean()
      .meta({ description: 'Whether this asset has been curated by the Poly team.' })
      .exactOptional(),
    license: z
      .enum(['UNKNOWN', 'CREATIVE_COMMONS_BY', 'ALL_RIGHTS_RESERVED'])
      .meta({
        description:
          'The license under which the author has made the asset available for use, if any.',
      })
      .exactOptional(),
    metadata: z
      .string()
      .meta({
        description:
          "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The unique identifier for the asset in the form: `assets/{ASSET_ID}`.',
      })
      .exactOptional(),
    presentationParams: PresentationParamsSchema.meta({
      description:
        'Hints for displaying the asset. Note that these parameters are not immutable; the author of an asset may change them post-publication.',
    }).exactOptional(),
    remixInfo: RemixInfoSchema.meta({
      description: 'The remix info for the asset.',
    }).exactOptional(),
    thumbnail: FileSchema.meta({
      description: 'The thumbnail image for the asset.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
      })
      .exactOptional(),
    visibility: z
      .enum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'UNLISTED', 'PUBLIC'])
      .meta({ description: 'The visibility of the asset and who can access it.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
  })

export type Asset = z.infer<typeof AssetSchema>

export const ImageErrorSchema = z
  .object({
    code: z
      .enum(['CODE_UNSPECIFIED', 'INVALID_IMAGE', 'IMAGE_TOO_BIG', 'WRONG_IMAGE_TYPE'])
      .meta({
        description: 'The type of image error encountered. Optional for older image errors.',
      })
      .exactOptional(),
    filePath: z
      .string()
      .meta({ description: 'The file path in the import of the image that was rejected.' })
      .exactOptional(),
  })
  .meta({ description: 'A message resulting from reading an image file.' })

export type ImageError = z.infer<typeof ImageErrorSchema>

export const ObjParseErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'The type of problem found (required).' })
      .exactOptional(),
    endIndex: z
      .int32()
      .meta({ description: 'The ending character index at which the problem was found.' })
      .exactOptional(),
    filePath: z
      .string()
      .meta({ description: 'The file path in which the problem was found.' })
      .exactOptional(),
    line: z
      .string()
      .meta({
        description:
          'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
      })
      .exactOptional(),
    lineNumber: z
      .int32()
      .meta({ description: 'Line number at which the problem was found.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'The starting character index at which the problem was found.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of an error resulting from parsing an OBJ file' })

export type ObjParseError = z.infer<typeof ObjParseErrorSchema>

export const AssetImportMessageSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'The code associated with this message.' })
      .exactOptional(),
    filePath: z
      .string()
      .meta({
        description: 'An optional file path. Only present for those error codes that specify it.',
      })
      .exactOptional(),
    imageError: ImageErrorSchema.meta({
      description: 'An optional image error. Only present for INVALID_IMAGE_FILE.',
    }).exactOptional(),
    objParseError: ObjParseErrorSchema.meta({
      description: 'An optional OBJ parse error. Only present for OBJ_PARSE_ERROR.',
    }).exactOptional(),
  })
  .meta({ description: 'A message generated by the asset import process.' })

export type AssetImportMessage = z.infer<typeof AssetImportMessageSchema>

export const ListAssetsResponseSchema = z
  .object({
    assets: z
      .array(AssetSchema)
      .meta({ description: 'A list of assets that match the criteria specified in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of assets in the list, without pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message from a request to list.' })

export type ListAssetsResponse = z.infer<typeof ListAssetsResponseSchema>

export const ListLikedAssetsResponseSchema = z
  .object({
    assets: z
      .array(AssetSchema)
      .meta({ description: 'A list of assets that match the criteria specified in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of assets in the list, without pagination.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message from a request to list.' })

export type ListLikedAssetsResponse = z.infer<typeof ListLikedAssetsResponseSchema>

export const UserAssetSchema = z
  .object({ asset: AssetSchema.meta({ description: 'An Asset.' }).exactOptional() })
  .meta({ description: "Data about the user's asset." })

export type UserAsset = z.infer<typeof UserAssetSchema>

export const ListUserAssetsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'The total number of assets in the list, without pagination.' })
      .exactOptional(),
    userAssets: z
      .array(UserAssetSchema)
      .meta({ description: 'A list of UserAssets matching the request.' })
      .exactOptional(),
  })
  .meta({ description: 'A response message from a request to list.' })

export type ListUserAssetsResponse = z.infer<typeof ListUserAssetsResponseSchema>

export const StartAssetImportResponseSchema = z
  .object({
    assetId: z
      .string()
      .meta({
        description:
          'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
      })
      .exactOptional(),
    assetImportId: z.string().meta({ description: 'The id of the asset import.' }).exactOptional(),
    assetImportMessages: z
      .array(AssetImportMessageSchema)
      .meta({
        description:
          'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
      })
      .exactOptional(),
    publishUrl: z.string().meta({ description: 'The publish URL for the asset.' }).exactOptional(),
  })
  .meta({
    description:
      'A response message from a request to startImport. This is returned in the response field of the Operation.',
  })

export type StartAssetImportResponse = z.infer<typeof StartAssetImportResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1AssetsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    category: z.string().exactOptional(),
    curated: z.stringbool().exactOptional(),
    format: z.string().exactOptional(),
    keywords: z.string().exactOptional(),
    maxComplexity: z
      .enum(['COMPLEXITY_UNSPECIFIED', 'COMPLEX', 'MEDIUM', 'SIMPLE'])
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAssetsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AssetSchema,
})

export const getV1NameAssetsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    visibility: z.enum(['VISIBILITY_UNSPECIFIED', 'PUBLISHED', 'PRIVATE']).exactOptional(),
  }),
  response: ListUserAssetsResponseSchema,
})

export const getV1NameLikedassetsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLikedAssetsResponseSchema,
})
