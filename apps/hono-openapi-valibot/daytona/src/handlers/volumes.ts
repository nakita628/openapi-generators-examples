import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { VolumeDtoSchema, CreateVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      operationId: 'listVolumes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(VolumeDtoSchema)) } },
          description: 'List of all volumes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all volumes',
      tags: ['volumes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          includeDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    describeRoute({
      operationId: 'createVolume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeDtoSchema) } },
          description: 'The volume has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new volume',
      tags: ['volumes'],
    }),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    validator('json', CreateVolumeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:volumeId',
    describeRoute({
      operationId: 'getVolume',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeDtoSchema) } },
          description: 'Volume details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get volume details',
      tags: ['volumes'],
    }),
    validator('param', v.object({ volumeId: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeId',
    describeRoute({
      operationId: 'deleteVolume',
      responses: {
        '200': { description: 'Volume has been marked for deletion' },
        '409': { description: 'Volume is in use by one or more sandboxes' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete volume',
      tags: ['volumes'],
    }),
    validator('param', v.object({ volumeId: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/by-name/:name',
    describeRoute({
      operationId: 'getVolumeByName',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VolumeDtoSchema) } },
          description: 'Volume details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get volume details by name',
      tags: ['volumes'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
