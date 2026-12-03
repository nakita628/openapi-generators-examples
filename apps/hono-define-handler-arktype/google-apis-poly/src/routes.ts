import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FormatComplexitySchema = type({
  'lodHint?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
  ),
  'triangleCount?': type('string').describe('The estimated number of triangles.'),
}).describe('Information on the complexity of this Format.')

export type FormatComplexity = typeof FormatComplexitySchema.infer

export const FileSchema = type({
  'contentType?': type('string').describe(
    'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
  ),
  'relativePath?': type('string').describe(
    'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
  ),
  'url?': type('string').describe('The URL where the file data can be retrieved.'),
}).describe('Represents a file in Poly, which can be a root, resource, or thumbnail file.')

export type File = typeof FileSchema.infer

export const FormatSchema = type({
  'formatComplexity?': FormatComplexitySchema.describe(
    'Complexity stats about this representation of the asset.',
  ),
  'formatType?': type('string').describe(
    'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
  ),
  'resources?': type(FileSchema)
    .array()
    .describe(
      'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
    ),
  'root?': FileSchema.describe(
    'The root of the file hierarchy. This will always be populated. For some format_types - such as `TILT`, which are self-contained - this is all of the data. Other types - such as `OBJ` - often reference other data elements. These are contained in the resources field.',
  ),
}).describe(
  'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
)

export type Format = typeof FormatSchema.infer

export const QuaternionSchema = type({
  'w?': type('number').describe('The scalar component.'),
  'x?': type('number').describe('The x component.'),
  'y?': type('number').describe('The y component.'),
  'z?': type('number').describe('The z component.'),
}).describe(
  'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
)

export type Quaternion = typeof QuaternionSchema.infer

export const PresentationParamsSchema = type({
  'backgroundColor?': type('string').describe(
    "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
  ),
  'colorSpace?': type("'UNKNOWN' | 'LINEAR' | 'GAMMA'").describe(
    "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
  ),
  'orientingRotation?': QuaternionSchema.describe(
    'A rotation that should be applied to the object root to make it upright. More precisely, this quaternion transforms from "object space" (the space in which the object is defined) to "presentation space", a coordinate system where +Y is up, +X is right, -Z is forward. For example, if the object is the Eiffel Tower, in its local coordinate system the object might be laid out such that the base of the tower is on the YZ plane and the tip of the tower is towards positive X. In this case this quaternion would specify a rotation (of 90 degrees about the Z axis) such that in the presentation space the base of the tower is aligned with the XZ plane, and the tip of the tower lies towards +Y. This rotation is unrelated to the object\'s pose in the web preview, which is just a camera position setting and is *not* reflected in this rotation. Please note: this is applicable only to the gLTF.',
  ),
}).describe(
  'Hints for displaying the asset, based on information available when the asset was uploaded.',
)

export type PresentationParams = typeof PresentationParamsSchema.infer

export const RemixInfoSchema = type({
  'sourceAsset?': type('string[]').describe(
    'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
  ),
}).describe(
  'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
)

export type RemixInfo = typeof RemixInfoSchema.infer

export const AssetSchema = type({
  'authorName?': type('string').describe(
    "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
  ),
  'createTime?': type('string').describe(
    'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
  ),
  'description?': type('string').describe(
    "The human-readable description, set by the asset's author.",
  ),
  'displayName?': type('string').describe("The human-readable name, set by the asset's author."),
  'formats?': type(FormatSchema)
    .array()
    .describe('A list of Formats where each format describes one representation of the asset.'),
  'isCurated?': type('boolean').describe('Whether this asset has been curated by the Poly team.'),
  'license?': type("'UNKNOWN' | 'CREATIVE_COMMONS_BY' | 'ALL_RIGHTS_RESERVED'").describe(
    'The license under which the author has made the asset available for use, if any.',
  ),
  'metadata?': type('string').describe(
    "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
  ),
  'name?': type('string').describe(
    'The unique identifier for the asset in the form: `assets/{ASSET_ID}`.',
  ),
  'presentationParams?': PresentationParamsSchema.describe(
    'Hints for displaying the asset. Note that these parameters are not immutable; the author of an asset may change them post-publication.',
  ),
  'remixInfo?': RemixInfoSchema.describe('The remix info for the asset.'),
  'thumbnail?': FileSchema.describe('The thumbnail image for the asset.'),
  'updateTime?': type('string').describe(
    'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
  ),
  'visibility?': type("'VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'UNLISTED' | 'PUBLIC'").describe(
    'The visibility of the asset and who can access it.',
  ),
}).describe(
  'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
)

export type Asset = typeof AssetSchema.infer

export const ImageErrorSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'INVALID_IMAGE' | 'IMAGE_TOO_BIG' | 'WRONG_IMAGE_TYPE'",
  ).describe('The type of image error encountered. Optional for older image errors.'),
  'filePath?': type('string').describe(
    'The file path in the import of the image that was rejected.',
  ),
}).describe('A message resulting from reading an image file.')

export type ImageError = typeof ImageErrorSchema.infer

export const ObjParseErrorSchema = type({
  'code?': type
    .enumerated(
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
    )
    .describe('The type of problem found (required).'),
  'endIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ending character index at which the problem was found.',
  ),
  'filePath?': type('string').describe('The file path in which the problem was found.'),
  'line?': type('string').describe(
    'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
  ),
  'lineNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Line number at which the problem was found.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting character index at which the problem was found.',
  ),
}).describe('Details of an error resulting from parsing an OBJ file')

export type ObjParseError = typeof ObjParseErrorSchema.infer

export const AssetImportMessageSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'NO_IMPORTABLE_FILE' | 'EMPTY_MODEL' | 'OBJ_PARSE_ERROR' | 'EXPIRED' | 'IMAGE_ERROR' | 'EXTRA_FILES_WITH_ARCHIVE' | 'DEFAULT_MATERIALS' | 'FATAL_ERROR' | 'INVALID_ELEMENT_TYPE'",
  ).describe('The code associated with this message.'),
  'filePath?': type('string').describe(
    'An optional file path. Only present for those error codes that specify it.',
  ),
  'imageError?': ImageErrorSchema.describe(
    'An optional image error. Only present for INVALID_IMAGE_FILE.',
  ),
  'objParseError?': ObjParseErrorSchema.describe(
    'An optional OBJ parse error. Only present for OBJ_PARSE_ERROR.',
  ),
}).describe('A message generated by the asset import process.')

export type AssetImportMessage = typeof AssetImportMessageSchema.infer

export const ListAssetsResponseSchema = type({
  'assets?': type(AssetSchema)
    .array()
    .describe('A list of assets that match the criteria specified in the request.'),
  'nextPageToken?': type('string').describe(
    'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of assets in the list, without pagination.',
  ),
}).describe('A response message from a request to list.')

export type ListAssetsResponse = typeof ListAssetsResponseSchema.infer

export const ListLikedAssetsResponseSchema = type({
  'assets?': type(AssetSchema)
    .array()
    .describe('A list of assets that match the criteria specified in the request.'),
  'nextPageToken?': type('string').describe(
    'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of assets in the list, without pagination.',
  ),
}).describe('A response message from a request to list.')

export type ListLikedAssetsResponse = typeof ListLikedAssetsResponseSchema.infer

export const UserAssetSchema = type({ 'asset?': AssetSchema.describe('An Asset.') }).describe(
  "Data about the user's asset.",
)

export type UserAsset = typeof UserAssetSchema.infer

export const ListUserAssetsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
  ),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of assets in the list, without pagination.',
  ),
  'userAssets?': type(UserAssetSchema)
    .array()
    .describe('A list of UserAssets matching the request.'),
}).describe('A response message from a request to list.')

export type ListUserAssetsResponse = typeof ListUserAssetsResponseSchema.infer

export const StartAssetImportResponseSchema = type({
  'assetId?': type('string').describe(
    'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
  ),
  'assetImportId?': type('string').describe('The id of the asset import.'),
  'assetImportMessages?': type(AssetImportMessageSchema)
    .array()
    .describe(
      'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
    ),
  'publishUrl?': type('string').describe('The publish URL for the asset.'),
}).describe(
  'A response message from a request to startImport. This is returned in the response field of the Operation.',
)

export type StartAssetImportResponse = typeof StartAssetImportResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1AssetsHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'category?': 'string',
      'curated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': 'string',
      'keywords?': 'string',
      'maxComplexity?': "'COMPLEXITY_UNSPECIFIED' | 'COMPLEX' | 'MEDIUM' | 'SIMPLE'",
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAssetsResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getV1NameAssetsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'visibility?': "'VISIBILITY_UNSPECIFIED' | 'PUBLISHED' | 'PRIVATE'",
    })['~standard'],
  },
  response: { '~standard': ListUserAssetsResponseSchema['~standard'] },
})

export const getV1NameLikedassetsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLikedAssetsResponseSchema['~standard'] },
})
