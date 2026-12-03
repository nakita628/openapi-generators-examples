import { Elysia, t } from 'elysia'
import {
  AnalysisArchiveSourceSchema,
  AnchoreImageSchema,
  AnchoreImageListSchema,
  ApiErrorResponseSchema,
  CVSSV2ScoresSchema,
  CVSSV3ScoresSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  DeleteImageResponseSchema,
  DeleteImageResponseListSchema,
  FileContentSearchListSchema,
  FileContentSearchResultSchema,
  ImageAnalysisRequestSchema,
  ImageContentSchema,
  ImageDetailSchema,
  ImageImportManifestSchema,
  ImageSourceSchema,
  ImportContentDigestsSchema,
  MalwareScanSchema,
  MetadataResponseSchema,
  NvdDataListSchema,
  NvdDataObjectSchema,
  PolicyEvaluationSchema,
  PolicyEvaluationListSchema,
  RegexContentMatchSchema,
  RegistryDigestSourceSchema,
  RegistryTagSourceSchema,
  RetrievedFileSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  SecretSearchResultSchema,
  VendorDataListSchema,
  VendorDataObjectSchema,
  VulnerabilitySchema,
  VulnerabilityListSchema,
  VulnerabilityResponseSchema,
} from '../../components/schemas'
import { ImagesModel } from './model'

export const images = new Elysia()
  .model({
    AnalysisArchiveSource: AnalysisArchiveSourceSchema,
    AnchoreImage: AnchoreImageSchema,
    AnchoreImageList: AnchoreImageListSchema,
    ApiErrorResponse: ApiErrorResponseSchema,
    CVSSV2Scores: CVSSV2ScoresSchema,
    CVSSV3Scores: CVSSV3ScoresSchema,
    ContentFilesResponse: ContentFilesResponseSchema,
    ContentJAVAPackageResponse: ContentJAVAPackageResponseSchema,
    ContentMalwareResponse: ContentMalwareResponseSchema,
    ContentPackageResponse: ContentPackageResponseSchema,
    DeleteImageResponse: DeleteImageResponseSchema,
    DeleteImageResponseList: DeleteImageResponseListSchema,
    FileContentSearchList: FileContentSearchListSchema,
    FileContentSearchResult: FileContentSearchResultSchema,
    ImageAnalysisRequest: ImageAnalysisRequestSchema,
    ImageContent: ImageContentSchema,
    ImageDetail: ImageDetailSchema,
    ImageImportManifest: ImageImportManifestSchema,
    ImageSource: ImageSourceSchema,
    ImportContentDigests: ImportContentDigestsSchema,
    MalwareScan: MalwareScanSchema,
    MetadataResponse: MetadataResponseSchema,
    NvdDataList: NvdDataListSchema,
    NvdDataObject: NvdDataObjectSchema,
    PolicyEvaluation: PolicyEvaluationSchema,
    PolicyEvaluationList: PolicyEvaluationListSchema,
    RegexContentMatch: RegexContentMatchSchema,
    RegistryDigestSource: RegistryDigestSourceSchema,
    RegistryTagSource: RegistryTagSourceSchema,
    RetrievedFile: RetrievedFileSchema,
    RetrievedFileList: RetrievedFileListSchema,
    SecretSearchList: SecretSearchListSchema,
    SecretSearchResult: SecretSearchResultSchema,
    VendorDataList: VendorDataListSchema,
    VendorDataObject: VendorDataObjectSchema,
    Vulnerability: VulnerabilitySchema,
    VulnerabilityList: VulnerabilityListSchema,
    VulnerabilityResponse: VulnerabilityResponseSchema,
  })
  .get('/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ImagesModel.list_imagesQuery,
    headers: ImagesModel.list_imagesHeaders,
    response: { 200: 'AnchoreImageList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'List all visible images',
      description: 'List all images visible to the user',
      operationId: 'list_images',
    },
  })
  .post('/images', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ImagesModel.add_imageQuery,
    headers: ImagesModel.add_imageHeaders,
    body: 'ImageAnalysisRequest',
    response: { 200: 'AnchoreImageList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Submit a new image for analysis by the engine',
      description: 'Creates a new analysis task that is executed asynchronously',
      operationId: 'add_image',
    },
  })
  .delete('/images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ImagesModel.delete_images_asyncQuery,
    headers: ImagesModel.delete_images_asyncHeaders,
    response: { 200: 'DeleteImageResponseList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Bulk mark images for deletion',
      description: 'Delete analysis for image digests in the list asynchronously',
      operationId: 'delete_images_async',
    },
  })
  .get('/images/by_id/:imageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_by_imageIdParams,
    headers: ImagesModel.get_image_by_imageIdHeaders,
    response: { 200: 'AnchoreImageList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Lookup image by docker imageId',
      operationId: 'get_image_by_imageId',
    },
  })
  .delete('/images/by_id/:imageId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.delete_image_by_imageIdParams,
    query: ImagesModel.delete_image_by_imageIdQuery,
    headers: ImagesModel.delete_image_by_imageIdHeaders,
    response: { 200: 'DeleteImageResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Delete image by docker imageId',
      operationId: 'delete_image_by_imageId',
    },
  })
  .get('/images/by_id/:imageId/check', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_policy_check_by_imageIdParams,
    query: ImagesModel.get_image_policy_check_by_imageIdQuery,
    headers: ImagesModel.get_image_policy_check_by_imageIdHeaders,
    response: { 200: 'PolicyEvaluationList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Check policy evaluation status for image',
      description: 'Get the policy evaluation for the given image',
      operationId: 'get_image_policy_check_by_imageId',
    },
  })
  .get('/images/by_id/:imageId/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_image_content_by_imageidParams,
    headers: ImagesModel.list_image_content_by_imageidHeaders,
    response: {
      200: ImagesModel.list_image_content_by_imageidResponse200,
      500: 'ApiErrorResponse',
    },
    detail: {
      tags: ['Images'],
      summary: 'List image content types',
      operationId: 'list_image_content_by_imageid',
    },
  })
  .get('/images/by_id/:imageId/content/files', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_imageId_filesParams,
    headers: ImagesModel.get_image_content_by_type_imageId_filesHeaders,
    response: { 200: 'ContentFilesResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      operationId: 'get_image_content_by_type_imageId_files',
    },
  })
  .get('/images/by_id/:imageId/content/java', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_imageId_javapackageParams,
    headers: ImagesModel.get_image_content_by_type_imageId_javapackageHeaders,
    response: { 200: 'ContentJAVAPackageResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      operationId: 'get_image_content_by_type_imageId_javapackage',
    },
  })
  .get('/images/by_id/:imageId/content/:ctype', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_imageIdParams,
    headers: ImagesModel.get_image_content_by_type_imageIdHeaders,
    response: { 200: 'ContentPackageResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      operationId: 'get_image_content_by_type_imageId',
    },
  })
  .get('/images/by_id/:imageId/vuln', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_vulnerability_types_by_imageIdParams,
    headers: ImagesModel.get_image_vulnerability_types_by_imageIdHeaders,
    response: {
      200: ImagesModel.get_image_vulnerability_types_by_imageIdResponse200,
      500: 'ApiErrorResponse',
    },
    detail: {
      tags: ['Images'],
      summary: 'Get vulnerability types',
      operationId: 'get_image_vulnerability_types_by_imageId',
    },
  })
  .get('/images/by_id/:imageId/vuln/:vtype', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_vulnerabilities_by_type_imageIdParams,
    headers: ImagesModel.get_image_vulnerabilities_by_type_imageIdHeaders,
    response: { 200: 'VulnerabilityResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      operationId: 'get_image_vulnerabilities_by_type_imageId',
    },
  })
  .get('/images/:imageDigest', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_imageParams,
    headers: ImagesModel.get_imageHeaders,
    response: { 200: 'AnchoreImageList', 500: 'ApiErrorResponse' },
    detail: { tags: ['Images'], summary: 'Get image metadata', operationId: 'get_image' },
  })
  .delete('/images/:imageDigest', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.delete_imageParams,
    query: ImagesModel.delete_imageQuery,
    headers: ImagesModel.delete_imageHeaders,
    response: { 200: 'DeleteImageResponse' },
    detail: { tags: ['Images'], summary: 'Delete an image analysis', operationId: 'delete_image' },
  })
  .get('/images/:imageDigest/artifacts/file_content_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_file_content_search_resultsParams,
    response: { 200: 'FileContentSearchList', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Return a list of analyzer artifacts of the specified type',
      operationId: 'list_file_content_search_results',
    },
  })
  .get('/images/:imageDigest/artifacts/retrieved_files', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_retrieved_filesParams,
    response: { 200: 'RetrievedFileList', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Return a list of analyzer artifacts of the specified type',
      operationId: 'list_retrieved_files',
    },
  })
  .get('/images/:imageDigest/artifacts/secret_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_secret_search_resultsParams,
    response: { 200: 'SecretSearchList', 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Return a list of analyzer artifacts of the specified type',
      operationId: 'list_secret_search_results',
    },
  })
  .get('/images/:imageDigest/check', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_policy_checkParams,
    query: ImagesModel.get_image_policy_checkQuery,
    headers: ImagesModel.get_image_policy_checkHeaders,
    response: { 200: 'PolicyEvaluationList', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Check policy evaluation status for image',
      description: 'Get the policy evaluation for the given image',
      operationId: 'get_image_policy_check',
    },
  })
  .get('/images/:imageDigest/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_image_contentParams,
    headers: ImagesModel.list_image_contentHeaders,
    response: { 200: ImagesModel.list_image_contentResponse200, 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'List image content types',
      operationId: 'list_image_content',
    },
  })
  .get('/images/:imageDigest/content/files', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_filesParams,
    headers: ImagesModel.get_image_content_by_type_filesHeaders,
    response: { 200: 'ContentFilesResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      operationId: 'get_image_content_by_type_files',
    },
  })
  .get('/images/:imageDigest/content/java', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_javapackageParams,
    headers: ImagesModel.get_image_content_by_type_javapackageHeaders,
    response: { 200: 'ContentJAVAPackageResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      operationId: 'get_image_content_by_type_javapackage',
    },
  })
  .get('/images/:imageDigest/content/malware', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_type_malwareParams,
    headers: ImagesModel.get_image_content_by_type_malwareHeaders,
    response: { 200: 'ContentMalwareResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type malware',
      operationId: 'get_image_content_by_type_malware',
    },
  })
  .get('/images/:imageDigest/content/:ctype', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_content_by_typeParams,
    headers: ImagesModel.get_image_content_by_typeHeaders,
    response: { 200: 'ContentPackageResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      operationId: 'get_image_content_by_type',
    },
  })
  .get('/images/:imageDigest/metadata', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.list_image_metadataParams,
    headers: ImagesModel.list_image_metadataHeaders,
    response: { 200: ImagesModel.list_image_metadataResponse200, 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'List image metadata types',
      operationId: 'list_image_metadata',
    },
  })
  .get('/images/:imageDigest/metadata/:mtype', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_metadata_by_typeParams,
    headers: ImagesModel.get_image_metadata_by_typeHeaders,
    response: { 200: 'MetadataResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get the metadata of an image by type',
      operationId: 'get_image_metadata_by_type',
    },
  })
  .get('/images/:imageDigest/sboms/native', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_sbom_nativeParams,
    headers: ImagesModel.get_image_sbom_nativeHeaders,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Images'],
      summary: 'Get image sbom in the native Anchore format',
      operationId: 'get_image_sbom_native',
    },
  })
  .get('/images/:imageDigest/vuln', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_vulnerability_typesParams,
    headers: ImagesModel.get_image_vulnerability_typesHeaders,
    response: {
      200: ImagesModel.get_image_vulnerability_typesResponse200,
      500: 'ApiErrorResponse',
    },
    detail: {
      tags: ['Images'],
      summary: 'Get vulnerability types',
      operationId: 'get_image_vulnerability_types',
    },
  })
  .get('/images/:imageDigest/vuln/:vtype', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ImagesModel.get_image_vulnerabilities_by_typeParams,
    query: ImagesModel.get_image_vulnerabilities_by_typeQuery,
    headers: ImagesModel.get_image_vulnerabilities_by_typeHeaders,
    response: { 200: 'VulnerabilityResponse', 500: 'ApiErrorResponse' },
    detail: {
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      operationId: 'get_image_vulnerabilities_by_type',
    },
  })
