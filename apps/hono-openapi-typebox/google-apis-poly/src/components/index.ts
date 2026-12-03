import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FormatComplexitySchema = Type.Object(
  {
    lodHint: Type.Optional(
      Type.Integer({
        description:
          'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
      }),
    ),
    triangleCount: Type.Optional(
      Type.String({ description: 'The estimated number of triangles.' }),
    ),
  },
  { ref: 'FormatComplexity', description: 'Information on the complexity of this Format.' },
)

export type FormatComplexity = Static<typeof FormatComplexitySchema>

export const FileSchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description:
          'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
      }),
    ),
    relativePath: Type.Optional(
      Type.String({
        description:
          'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL where the file data can be retrieved.' }),
    ),
  },
  {
    ref: 'File',
    description: 'Represents a file in Poly, which can be a root, resource, or thumbnail file.',
  },
)

export type File = Static<typeof FileSchema>

export const FormatSchema = Type.Object(
  {
    formatComplexity: Type.Optional(FormatComplexitySchema),
    formatType: Type.Optional(
      Type.String({
        description:
          'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
      }),
    ),
    resources: Type.Optional(
      Type.Array(FileSchema, {
        description:
          'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
      }),
    ),
    root: Type.Optional(FileSchema),
  },
  {
    ref: 'Format',
    description:
      'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
  },
)

export type Format = Static<typeof FormatSchema>

export const QuaternionSchema = Type.Object(
  {
    w: Type.Optional(Type.Number({ description: 'The scalar component.' })),
    x: Type.Optional(Type.Number({ description: 'The x component.' })),
    y: Type.Optional(Type.Number({ description: 'The y component.' })),
    z: Type.Optional(Type.Number({ description: 'The z component.' })),
  },
  {
    ref: 'Quaternion',
    description:
      'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
  },
)

export type Quaternion = Static<typeof QuaternionSchema>

export const PresentationParamsSchema = Type.Object(
  {
    backgroundColor: Type.Optional(
      Type.String({
        description:
          "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
      }),
    ),
    colorSpace: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('LINEAR'), Type.Literal('GAMMA')], {
        description:
          "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
      }),
    ),
    orientingRotation: Type.Optional(QuaternionSchema),
  },
  {
    ref: 'PresentationParams',
    description:
      'Hints for displaying the asset, based on information available when the asset was uploaded.',
  },
)

export type PresentationParams = Static<typeof PresentationParamsSchema>

export const RemixInfoSchema = Type.Object(
  {
    sourceAsset: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
      }),
    ),
  },
  {
    ref: 'RemixInfo',
    description:
      'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
  },
)

export type RemixInfo = Static<typeof RemixInfoSchema>

export const AssetSchema = Type.Object(
  {
    authorName: Type.Optional(
      Type.String({
        description:
          "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: "The human-readable description, set by the asset's author." }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "The human-readable name, set by the asset's author." }),
    ),
    formats: Type.Optional(
      Type.Array(FormatSchema, {
        description:
          'A list of Formats where each format describes one representation of the asset.',
      }),
    ),
    isCurated: Type.Optional(
      Type.Boolean({ description: 'Whether this asset has been curated by the Poly team.' }),
    ),
    license: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('CREATIVE_COMMONS_BY'),
          Type.Literal('ALL_RIGHTS_RESERVED'),
        ],
        {
          description:
            'The license under which the author has made the asset available for use, if any.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.String({
        description:
          "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The unique identifier for the asset in the form: `assets/{ASSET_ID}`.',
      }),
    ),
    presentationParams: Type.Optional(PresentationParamsSchema),
    remixInfo: Type.Optional(RemixInfoSchema),
    thumbnail: Type.Optional(FileSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
      }),
    ),
    visibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('VISIBILITY_UNSPECIFIED'),
          Type.Literal('PRIVATE'),
          Type.Literal('UNLISTED'),
          Type.Literal('PUBLIC'),
        ],
        { description: 'The visibility of the asset and who can access it.' },
      ),
    ),
  },
  {
    ref: 'Asset',
    description:
      'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
  },
)

export type Asset = Static<typeof AssetSchema>

export const ImageErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('INVALID_IMAGE'),
          Type.Literal('IMAGE_TOO_BIG'),
          Type.Literal('WRONG_IMAGE_TYPE'),
        ],
        { description: 'The type of image error encountered. Optional for older image errors.' },
      ),
    ),
    filePath: Type.Optional(
      Type.String({ description: 'The file path in the import of the image that was rejected.' }),
    ),
  },
  { ref: 'ImageError', description: 'A message resulting from reading an image file.' },
)

export type ImageError = Static<typeof ImageErrorSchema>

export const ObjParseErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('INCONSISTENT_VERTEX_REFS'),
          Type.Literal('INVALID_COMMAND'),
          Type.Literal('INVALID_NUMBER'),
          Type.Literal('INVALID_VERTEX_REF'),
          Type.Literal('MISSING_GEOMETRIC_VERTEX'),
          Type.Literal('MISSING_TOKEN'),
          Type.Literal('TOO_FEW_DIMENSIONS'),
          Type.Literal('TOO_FEW_VERTICES'),
          Type.Literal('TOO_MANY_DIMENSIONS'),
          Type.Literal('UNSUPPORTED_COMMAND'),
          Type.Literal('UNUSED_TOKENS'),
          Type.Literal('VERTEX_NOT_FOUND'),
          Type.Literal('NUMBER_OUT_OF_RANGE'),
          Type.Literal('INVALID_VALUE'),
          Type.Literal('INVALID_TEXTURE_OPTION'),
          Type.Literal('TOO_MANY_PROBLEMS'),
          Type.Literal('MISSING_FILE_NAME'),
          Type.Literal('FILE_NOT_FOUND'),
          Type.Literal('UNKNOWN_MATERIAL'),
          Type.Literal('NO_MATERIAL_DEFINED'),
          Type.Literal('INVALID_SMOOTHING_GROUP'),
          Type.Literal('MISSING_VERTEX_COLORS'),
          Type.Literal('FILE_SUBSTITUTION'),
          Type.Literal('LINE_TOO_LONG'),
          Type.Literal('INVALID_FILE_PATH'),
        ],
        { description: 'The type of problem found (required).' },
      ),
    ),
    endIndex: Type.Optional(
      Type.Integer({ description: 'The ending character index at which the problem was found.' }),
    ),
    filePath: Type.Optional(
      Type.String({ description: 'The file path in which the problem was found.' }),
    ),
    line: Type.Optional(
      Type.String({
        description:
          'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
      }),
    ),
    lineNumber: Type.Optional(
      Type.Integer({ description: 'Line number at which the problem was found.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({ description: 'The starting character index at which the problem was found.' }),
    ),
  },
  { ref: 'ObjParseError', description: 'Details of an error resulting from parsing an OBJ file' },
)

export type ObjParseError = Static<typeof ObjParseErrorSchema>

export const AssetImportMessageSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('NO_IMPORTABLE_FILE'),
          Type.Literal('EMPTY_MODEL'),
          Type.Literal('OBJ_PARSE_ERROR'),
          Type.Literal('EXPIRED'),
          Type.Literal('IMAGE_ERROR'),
          Type.Literal('EXTRA_FILES_WITH_ARCHIVE'),
          Type.Literal('DEFAULT_MATERIALS'),
          Type.Literal('FATAL_ERROR'),
          Type.Literal('INVALID_ELEMENT_TYPE'),
        ],
        { description: 'The code associated with this message.' },
      ),
    ),
    filePath: Type.Optional(
      Type.String({
        description: 'An optional file path. Only present for those error codes that specify it.',
      }),
    ),
    imageError: Type.Optional(ImageErrorSchema),
    objParseError: Type.Optional(ObjParseErrorSchema),
  },
  { ref: 'AssetImportMessage', description: 'A message generated by the asset import process.' },
)

export type AssetImportMessage = Static<typeof AssetImportMessageSchema>

export const ListAssetsResponseSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(AssetSchema, {
        description: 'A list of assets that match the criteria specified in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of assets in the list, without pagination.' }),
    ),
  },
  { ref: 'ListAssetsResponse', description: 'A response message from a request to list.' },
)

export type ListAssetsResponse = Static<typeof ListAssetsResponseSchema>

export const ListLikedAssetsResponseSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(AssetSchema, {
        description: 'A list of assets that match the criteria specified in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of assets in the list, without pagination.' }),
    ),
  },
  { ref: 'ListLikedAssetsResponse', description: 'A response message from a request to list.' },
)

export type ListLikedAssetsResponse = Static<typeof ListLikedAssetsResponseSchema>

export const UserAssetSchema = Type.Object(
  { asset: Type.Optional(AssetSchema) },
  { ref: 'UserAsset', description: "Data about the user's asset." },
)

export type UserAsset = Static<typeof UserAssetSchema>

export const ListUserAssetsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'The total number of assets in the list, without pagination.' }),
    ),
    userAssets: Type.Optional(
      Type.Array(UserAssetSchema, { description: 'A list of UserAssets matching the request.' }),
    ),
  },
  { ref: 'ListUserAssetsResponse', description: 'A response message from a request to list.' },
)

export type ListUserAssetsResponse = Static<typeof ListUserAssetsResponseSchema>

export const StartAssetImportResponseSchema = Type.Object(
  {
    assetId: Type.Optional(
      Type.String({
        description:
          'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
      }),
    ),
    assetImportId: Type.Optional(Type.String({ description: 'The id of the asset import.' })),
    assetImportMessages: Type.Optional(
      Type.Array(AssetImportMessageSchema, {
        description:
          'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
      }),
    ),
    publishUrl: Type.Optional(Type.String({ description: 'The publish URL for the asset.' })),
  },
  {
    ref: 'StartAssetImportResponse',
    description:
      'A response message from a request to startImport. This is returned in the response field of the Operation.',
  },
)

export type StartAssetImportResponse = Static<typeof StartAssetImportResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
