import { t } from 'elysia'

export const FormatComplexitySchema = t.Object(
  {
    lodHint: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A non-negative integer that represents the level of detail (LOD) of this format relative to other formats of the same asset with the same format_type. This hint allows you to sort formats from the most-detailed (0) to least-detailed (integers greater than 0).',
      }),
    ),
    triangleCount: t.Optional(t.String({ description: 'The estimated number of triangles.' })),
  },
  { description: 'Information on the complexity of this Format.' },
)

export const FileSchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description:
          'The MIME content-type, such as `image/png`. For more information, see [MIME types](//developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types).',
      }),
    ),
    relativePath: t.Optional(
      t.String({
        description:
          'The path of the resource file relative to the root file. For root or thumbnail files, this is just the filename.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL where the file data can be retrieved.' })),
  },
  { description: 'Represents a file in Poly, which can be a root, resource, or thumbnail file.' },
)

export const FormatSchema = t.Object(
  {
    formatComplexity: t.Optional(FormatComplexitySchema),
    formatType: t.Optional(
      t.String({
        description:
          'A short string that identifies the format type of this representation. Possible values are: `FBX`, `GLTF`, `GLTF2`, `OBJ`, and `TILT`.',
      }),
    ),
    resources: t.Optional(
      t.Array(FileSchema, {
        description:
          'A list of dependencies of the root element. May include, but is not limited to, materials, textures, and shader programs.',
      }),
    ),
    root: t.Optional(FileSchema),
  },
  {
    description:
      'The same asset can be represented in different formats, for example, a [WaveFront .obj](//en.wikipedia.org/wiki/Wavefront_.obj_file) file with its corresponding .mtl file or a [Khronos glTF](//www.khronos.org/gltf) file with its corresponding .glb binary data. A format refers to a specific representation of an asset and contains all information needed to retrieve and describe this representation.',
  },
)

export const QuaternionSchema = t.Object(
  {
    w: t.Optional(t.Number({ format: 'double', description: 'The scalar component.' })),
    x: t.Optional(t.Number({ format: 'double', description: 'The x component.' })),
    y: t.Optional(t.Number({ format: 'double', description: 'The y component.' })),
    z: t.Optional(t.Number({ format: 'double', description: 'The z component.' })),
  },
  {
    description:
      'A [Quaternion](//en.wikipedia.org/wiki/Quaternion). Please note: if in the response you see "w: 1" and nothing else this is the default value of [0, 0, 0, 1] where x,y, and z are 0.',
  },
)

export const PresentationParamsSchema = t.Object(
  {
    backgroundColor: t.Optional(
      t.String({
        description:
          "A background color which could be used for displaying the 3D asset in a 'thumbnail' or 'palette' style view. Authors have the option to set this background color when publishing or editing their asset. This is represented as a six-digit hexademical triplet specifying the RGB components of the background color, e.g. #FF0000 for Red.",
      }),
    ),
    colorSpace: t.Optional(
      t.UnionEnum(['UNKNOWN', 'LINEAR', 'GAMMA'], {
        description:
          "The materials' diffuse/albedo color. This does not apply to vertex colors or texture maps.",
        default: undefined,
      }),
    ),
    orientingRotation: t.Optional(QuaternionSchema),
  },
  {
    description:
      'Hints for displaying the asset, based on information available when the asset was uploaded.',
  },
)

export const RemixInfoSchema = t.Object(
  {
    sourceAsset: t.Optional(
      t.Array(t.String(), {
        description: 'Resource ids for the sources of this remix, of the form: `assets/{ASSET_ID}`',
      }),
    ),
  },
  {
    description:
      'Info about the sources of this asset (i.e. assets that were remixed to create this asset).',
  },
)

export const AssetSchema = t.Object(
  {
    authorName: t.Optional(
      t.String({
        description:
          "The author's publicly visible name. Use this name when giving credit to the author. For more information, see [Licensing](/poly/discover/licensing).",
      }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'For published assets, the time when the asset was published. For unpublished assets, the time when the asset was created.',
      }),
    ),
    description: t.Optional(
      t.String({ description: "The human-readable description, set by the asset's author." }),
    ),
    displayName: t.Optional(
      t.String({ description: "The human-readable name, set by the asset's author." }),
    ),
    formats: t.Optional(
      t.Array(FormatSchema, {
        description:
          'A list of Formats where each format describes one representation of the asset.',
      }),
    ),
    isCurated: t.Optional(
      t.Boolean({ description: 'Whether this asset has been curated by the Poly team.' }),
    ),
    license: t.Optional(
      t.UnionEnum(['UNKNOWN', 'CREATIVE_COMMONS_BY', 'ALL_RIGHTS_RESERVED'], {
        description:
          'The license under which the author has made the asset available for use, if any.',
        default: undefined,
      }),
    ),
    metadata: t.Optional(
      t.String({
        description:
          "Application-defined opaque metadata for this asset. This field is only returned when querying for the signed-in user's own assets, not for public assets. This string is limited to 1K chars. It is up to the creator of the asset to define the format for this string (for example, JSON).",
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The unique identifier for the asset in the form: `assets/{ASSET_ID}`.',
      }),
    ),
    presentationParams: t.Optional(PresentationParamsSchema),
    remixInfo: t.Optional(RemixInfoSchema),
    thumbnail: t.Optional(FileSchema),
    updateTime: t.Optional(
      t.String({
        description:
          'The time when the asset was last modified. For published assets, whose contents are immutable, the update time changes only when metadata properties, such as visibility, are updated.',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['VISIBILITY_UNSPECIFIED', 'PRIVATE', 'UNLISTED', 'PUBLIC'], {
        description: 'The visibility of the asset and who can access it.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents and describes an asset in the Poly library. An asset is a 3D model or scene created using [Tilt Brush](//www.tiltbrush.com), [Blocks](//vr.google.com/blocks/), or any 3D program that produces a file that can be upload to Poly.',
  },
)

export const ImageErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(['CODE_UNSPECIFIED', 'INVALID_IMAGE', 'IMAGE_TOO_BIG', 'WRONG_IMAGE_TYPE'], {
        description: 'The type of image error encountered. Optional for older image errors.',
        default: undefined,
      }),
    ),
    filePath: t.Optional(
      t.String({ description: 'The file path in the import of the image that was rejected.' }),
    ),
  },
  { description: 'A message resulting from reading an image file.' },
)

export const ObjParseErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of problem found (required).', default: undefined },
      ),
    ),
    endIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ending character index at which the problem was found.',
      }),
    ),
    filePath: t.Optional(
      t.String({ description: 'The file path in which the problem was found.' }),
    ),
    line: t.Optional(
      t.String({
        description:
          'The text of the line. Note that this may be truncated if the line was very long. This may not include the error if it occurs after line truncation.',
      }),
    ),
    lineNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Line number at which the problem was found.',
      }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The starting character index at which the problem was found.',
      }),
    ),
  },
  { description: 'Details of an error resulting from parsing an OBJ file' },
)

export const AssetImportMessageSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The code associated with this message.', default: undefined },
      ),
    ),
    filePath: t.Optional(
      t.String({
        description: 'An optional file path. Only present for those error codes that specify it.',
      }),
    ),
    imageError: t.Optional(ImageErrorSchema),
    objParseError: t.Optional(ObjParseErrorSchema),
  },
  { description: 'A message generated by the asset import process.' },
)

export const ListAssetsResponseSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(AssetSchema, {
        description: 'A list of assets that match the criteria specified in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of assets in the list, without pagination.',
      }),
    ),
  },
  { description: 'A response message from a request to list.' },
)

export const ListLikedAssetsResponseSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(AssetSchema, {
        description: 'A list of assets that match the criteria specified in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of assets in the list, without pagination.',
      }),
    ),
  },
  { description: 'A response message from a request to list.' },
)

export const UserAssetSchema = t.Object(
  { asset: t.Optional(AssetSchema) },
  { description: "Data about the user's asset." },
)

export const ListUserAssetsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token for retrieving the next page. If empty, indicates that there are no more pages. To get the next page, submit the same request specifying this value as the page_token.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of assets in the list, without pagination.',
      }),
    ),
    userAssets: t.Optional(
      t.Array(UserAssetSchema, { description: 'A list of UserAssets matching the request.' }),
    ),
  },
  { description: 'A response message from a request to list.' },
)

export const StartAssetImportResponseSchema = t.Object(
  {
    assetId: t.Optional(
      t.String({
        description:
          'The id of newly created asset. If this is empty when the operation is complete it means the import failed. Please refer to the assetImportMessages field to understand what went wrong.',
      }),
    ),
    assetImportId: t.Optional(t.String({ description: 'The id of the asset import.' })),
    assetImportMessages: t.Optional(
      t.Array(AssetImportMessageSchema, {
        description:
          'The message from the asset import. This will contain any warnings (or - in the case of failure - errors) that occurred during import.',
      }),
    ),
    publishUrl: t.Optional(t.String({ description: 'The publish URL for the asset.' })),
  },
  {
    description:
      'A response message from a request to startImport. This is returned in the response field of the Operation.',
  },
)
