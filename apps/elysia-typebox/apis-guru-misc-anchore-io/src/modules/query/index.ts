import { Elysia } from 'elysia'
import {
  ApiErrorResponseSchema,
  CVSSV2ScoresSchema,
  CVSSV3ScoresSchema,
  ImageReferenceSchema,
  ImageWithPackagesSchema,
  NvdDataListSchema,
  NvdDataObjectSchema,
  PackageReferenceSchema,
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
  PaginationPropertiesSchema,
  StandaloneVulnerabilitySchema,
  TagEntrySchema,
  VendorDataListSchema,
  VendorDataObjectSchema,
  VulnerabilityReferenceSchema,
  VulnerableImageSchema,
  VulnerablePackageReferenceSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    ApiErrorResponse: ApiErrorResponseSchema,
    CVSSV2Scores: CVSSV2ScoresSchema,
    CVSSV3Scores: CVSSV3ScoresSchema,
    ImageReference: ImageReferenceSchema,
    ImageWithPackages: ImageWithPackagesSchema,
    NvdDataList: NvdDataListSchema,
    NvdDataObject: NvdDataObjectSchema,
    PackageReference: PackageReferenceSchema,
    PaginatedImageList: PaginatedImageListSchema,
    PaginatedVulnerabilityList: PaginatedVulnerabilityListSchema,
    PaginatedVulnerableImageList: PaginatedVulnerableImageListSchema,
    PaginationProperties: PaginationPropertiesSchema,
    StandaloneVulnerability: StandaloneVulnerabilitySchema,
    TagEntry: TagEntrySchema,
    VendorDataList: VendorDataListSchema,
    VendorDataObject: VendorDataObjectSchema,
    VulnerabilityReference: VulnerabilityReferenceSchema,
    VulnerableImage: VulnerableImageSchema,
    VulnerablePackageReference: VulnerablePackageReferenceSchema,
  })
  .get('/query/images/by_package', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: QueryModel.query_images_by_packageQuery,
    headers: QueryModel.query_images_by_packageHeaders,
    response: { 200: 'PaginatedImageList', 400: 'ApiErrorResponse' },
    detail: {
      tags: ['Query'],
      summary: 'List of images containing given package',
      description: 'Filterable query interface to search for images containing specified package',
      operationId: 'query_images_by_package',
    },
  })
  .get('/query/images/by_vulnerability', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: QueryModel.query_images_by_vulnerabilityQuery,
    headers: QueryModel.query_images_by_vulnerabilityHeaders,
    response: { 200: 'PaginatedVulnerableImageList', 400: 'ApiErrorResponse' },
    detail: {
      tags: ['Query'],
      summary: 'List images vulnerable to the specific vulnerability ID.',
      description:
        'Returns a listing of images and their respective packages vulnerable to the given vulnerability ID',
      operationId: 'query_images_by_vulnerability',
    },
  })
  .get('/query/vulnerabilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: QueryModel.query_vulnerabilitiesQuery,
    response: { 200: 'PaginatedVulnerabilityList', 400: 'ApiErrorResponse' },
    detail: {
      tags: ['Query'],
      summary: 'Listing information about given vulnerability',
      description:
        'List (w/filters) vulnerability records known by the system, with affected packages information if present',
      operationId: 'query_vulnerabilities',
    },
  })
