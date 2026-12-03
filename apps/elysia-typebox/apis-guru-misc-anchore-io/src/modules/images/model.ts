import { t, type UnwrapSchema } from 'elysia'

export const ImagesModel = {
  list_imagesQuery: t.Object({
    history: t.Optional(t.Boolean()),
    fulltag: t.Optional(t.String()),
    image_status: t.Optional(t.UnionEnum(['all', 'active', 'deleting'], { default: 'active' })),
    analysis_status: t.Optional(
      t.UnionEnum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'], {
        default: undefined,
      }),
    ),
  }),
  list_imagesHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  add_imageQuery: t.Object({
    force: t.Optional(t.Boolean()),
    autosubscribe: t.Optional(t.Boolean()),
  }),
  add_imageHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_images_asyncQuery: t.Object({
    imageDigests: t.Array(t.String()),
    force: t.Optional(t.Boolean()),
  }),
  delete_images_asyncHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_by_imageIdParams: t.Object({ imageId: t.String() }),
  get_image_by_imageIdHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_image_by_imageIdParams: t.Object({ imageId: t.String() }),
  delete_image_by_imageIdQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  delete_image_by_imageIdHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_policy_check_by_imageIdParams: t.Object({ imageId: t.String() }),
  get_image_policy_check_by_imageIdQuery: t.Object({
    policyId: t.Optional(t.String()),
    tag: t.String(),
    detail: t.Optional(t.Boolean()),
    history: t.Optional(t.Boolean()),
  }),
  get_image_policy_check_by_imageIdHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  list_image_content_by_imageidParams: t.Object({ imageId: t.String() }),
  list_image_content_by_imageidHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_image_content_by_imageidResponse200: t.Array(t.String()),
  get_image_content_by_type_imageId_filesParams: t.Object({ imageId: t.String() }),
  get_image_content_by_type_imageId_filesHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_content_by_type_imageId_javapackageParams: t.Object({ imageId: t.String() }),
  get_image_content_by_type_imageId_javapackageHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_content_by_type_imageIdParams: t.Object({ imageId: t.String(), ctype: t.String() }),
  get_image_content_by_type_imageIdHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_vulnerability_types_by_imageIdParams: t.Object({ imageId: t.String() }),
  get_image_vulnerability_types_by_imageIdHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_vulnerability_types_by_imageIdResponse200: t.Array(
    t.UnionEnum(['all', 'os', 'non-os'], { default: undefined }),
  ),
  get_image_vulnerabilities_by_type_imageIdParams: t.Object({
    imageId: t.String(),
    vtype: t.String(),
  }),
  get_image_vulnerabilities_by_type_imageIdHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_imageParams: t.Object({ imageDigest: t.String() }),
  get_imageHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  delete_imageParams: t.Object({ imageDigest: t.String() }),
  delete_imageQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  delete_imageHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_file_content_search_resultsParams: t.Object({ imageDigest: t.String() }),
  list_retrieved_filesParams: t.Object({ imageDigest: t.String() }),
  list_secret_search_resultsParams: t.Object({ imageDigest: t.String() }),
  get_image_policy_checkParams: t.Object({ imageDigest: t.String() }),
  get_image_policy_checkQuery: t.Object({
    policyId: t.Optional(t.String()),
    tag: t.String(),
    detail: t.Optional(t.Boolean()),
    history: t.Optional(t.Boolean()),
    interactive: t.Optional(t.Boolean()),
  }),
  get_image_policy_checkHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_image_contentParams: t.Object({ imageDigest: t.String() }),
  list_image_contentHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_image_contentResponse200: t.Array(t.String()),
  get_image_content_by_type_filesParams: t.Object({ imageDigest: t.String() }),
  get_image_content_by_type_filesHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_content_by_type_javapackageParams: t.Object({ imageDigest: t.String() }),
  get_image_content_by_type_javapackageHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_content_by_type_malwareParams: t.Object({ imageDigest: t.String() }),
  get_image_content_by_type_malwareHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
  get_image_content_by_typeParams: t.Object({ imageDigest: t.String(), ctype: t.String() }),
  get_image_content_by_typeHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_image_metadataParams: t.Object({ imageDigest: t.String() }),
  list_image_metadataHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  list_image_metadataResponse200: t.Array(t.String()),
  get_image_metadata_by_typeParams: t.Object({ imageDigest: t.String(), mtype: t.String() }),
  get_image_metadata_by_typeHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_sbom_nativeParams: t.Object({ imageDigest: t.String() }),
  get_image_sbom_nativeHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_vulnerability_typesParams: t.Object({ imageDigest: t.String() }),
  get_image_vulnerability_typesHeaders: t.Object({ 'x-anchore-account': t.Optional(t.String()) }),
  get_image_vulnerability_typesResponse200: t.Array(
    t.UnionEnum(['all', 'os', 'non-os'], { default: undefined }),
  ),
  get_image_vulnerabilities_by_typeParams: t.Object({ imageDigest: t.String(), vtype: t.String() }),
  get_image_vulnerabilities_by_typeQuery: t.Object({
    force_refresh: t.Optional(t.Boolean()),
    vendor_only: t.Optional(t.Boolean()),
  }),
  get_image_vulnerabilities_by_typeHeaders: t.Object({
    'x-anchore-account': t.Optional(t.String()),
  }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
