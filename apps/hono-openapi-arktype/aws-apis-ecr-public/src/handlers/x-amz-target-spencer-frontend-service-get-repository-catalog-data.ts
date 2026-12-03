import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  GetRepositoryCatalogDataResponseSchema,
  GetRepositoryCatalogDataRequestSchema,
  RepositoryCatalogDataNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.GetRepositoryCatalogData',
  describeRoute({
    operationId: 'GetRepositoryCatalogData',
    description:
      'Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetRepositoryCatalogDataResponseSchema) },
        },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'RepositoryCatalogDataNotFoundException',
        content: {
          'application/json': { schema: resolver(RepositoryCatalogDataNotFoundExceptionSchema) },
        },
      },
      '483': {
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedCommandException',
        content: { 'application/json': { schema: resolver(UnsupportedCommandExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SpencerFrontendService.GetRepositoryCatalogData'",
    }),
  ),
  validator('json', GetRepositoryCatalogDataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
