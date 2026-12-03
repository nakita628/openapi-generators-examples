import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { VolumeDtoSchema, CreateVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      operationId: 'listVolumes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(VolumeDtoSchema)) } },
          description: 'List of all volumes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all volumes',
      tags: ['volumes'],
    }),
    validator('query', z.object({ includeDeleted: z.stringbool().exactOptional() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ volumeId: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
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
    validator('param', z.object({ name: z.string() })),
    validator('header', z.object({ 'x-daytona-organization-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
