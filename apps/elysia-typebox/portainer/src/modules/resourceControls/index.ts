import { Elysia, t } from 'elysia'
import {
  PortainerResourceAccessLevelSchema,
  PortainerResourceControlSchema,
  PortainerResourceControlTypeSchema,
  PortainerTeamResourceAccessSchema,
  PortainerUserResourceAccessSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
  ResourcecontrolsResourceControlUpdatePayloadSchema,
} from '../../components/schemas'
import { ResourceControlsModel } from './model'

export const resourceControls = new Elysia()
  .model({
    PortainerResourceAccessLevel: PortainerResourceAccessLevelSchema,
    PortainerResourceControl: PortainerResourceControlSchema,
    PortainerResourceControlType: PortainerResourceControlTypeSchema,
    PortainerTeamResourceAccess: PortainerTeamResourceAccessSchema,
    PortainerUserResourceAccess: PortainerUserResourceAccessSchema,
    ResourcecontrolsResourceControlCreatePayload:
      ResourcecontrolsResourceControlCreatePayloadSchema,
    ResourcecontrolsResourceControlUpdatePayload:
      ResourcecontrolsResourceControlUpdatePayloadSchema,
  })
  .post('/resource_controls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResourcecontrolsResourceControlCreatePayload',
    response: { 200: 'PortainerResourceControl', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['resource_controls'],
      summary: 'Create a new resource control',
      description:
        'Create a new resource control to restrict access to a Docker resource.\n**Access policy**: administrator',
      operationId: 'ResourceControlCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/resource_controls/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResourceControlsModel.ResourceControlUpdateParams,
    body: 'ResourcecontrolsResourceControlUpdatePayload',
    response: {
      200: 'PortainerResourceControl',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['resource_controls'],
      summary: 'Update a resource control',
      description: 'Update a resource control\n**Access policy**: authenticated',
      operationId: 'ResourceControlUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/resource_controls/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourceControlsModel.ResourceControlDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['resource_controls'],
      summary: 'Remove a resource control',
      description: 'Remove a resource control.\n**Access policy**: administrator',
      operationId: 'ResourceControlDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
