import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  GetDataLakeSettingsResponseSchema,
} from '../components'

export const getDataLakeSettingsHandler = new Hono().post(
  '/GetDataLakeSettings',
  describeRoute({
    operationId: 'GetDataLakeSettings',
    description:
      'Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDataLakeSettingsResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        CatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
