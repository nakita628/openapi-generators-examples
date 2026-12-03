import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ExternalLocationInfoSchema,
  CreateExternalLocationSchema,
  UpdateExternalLocationSchema,
  ListExternalLocationsResponseSchema,
} from '../components'

export const externalLocationsHandler = new Hono()
  .get(
    '/external-locations',
    describeRoute({
      tags: ['External Locations'],
      summary: 'List external locations',
      description:
        'Gets an array of external locations (ExternalLocationInfo objects) from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nLocations visible only through BROWSE are included only with include_browse=true\nand return discovery metadata with browse_only=true.\n',
      operationId: 'listExternalLocations',
      responses: {
        '200': {
          description: 'The external location list was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(ListExternalLocationsResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external-locations',
    describeRoute({
      tags: ['External Locations'],
      summary: 'Create an external location',
      description:
        'Creates a new external location entry in the metastore. The caller must be a metastore admin to be able to create external locations.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.\n',
      operationId: 'createExternalLocation',
      responses: {
        '200': {
          description: 'The new external location was successfully created.',
          content: { 'application/json': { schema: resolver(ExternalLocationInfoSchema) } },
        },
      },
    }),
    validator('json', CreateExternalLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external-locations/:name',
    describeRoute({
      tags: ['External Locations'],
      summary: 'Get an external location',
      description:
        'Gets an external location from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nA BROWSE grant alone requires include_browse=true and returns discovery metadata\nwith browse_only=true.\n',
      operationId: 'getExternalLocation',
      responses: {
        '200': {
          description: 'The external location was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ExternalLocationInfoSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/external-locations/:name',
    describeRoute({
      tags: ['External Locations'],
      summary: 'Delete an external location',
      description:
        'Deletes the specified external location from the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, the deletion fails while the location is in use: a table, volume\nor registered model is stored under it, a catalog or schema keeps its managed storage\nunder it, or a storage cleanup is pending there.',
      operationId: 'deleteExternalLocation',
      responses: { '200': { description: 'The external location was successfully deleted.' } },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external-locations/:name',
    describeRoute({
      tags: ['External Locations'],
      summary: 'Update an external location',
      description:
        'Updates an external location in the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, changing the url fails if the location is in use (as described for\ndeleting it), unless the new url is the same as, or a parent of, the old one.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.',
      operationId: 'updateExternalLocation',
      responses: {
        '200': {
          description: 'The external location was successfully updated.',
          content: { 'application/json': { schema: resolver(ExternalLocationInfoSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', UpdateExternalLocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
