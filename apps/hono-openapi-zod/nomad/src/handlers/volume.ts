import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CSIVolumeCreateRequestSchema,
  CSIVolumeRegisterRequestSchema,
  BadRequestResponseResponse,
  DeleteVolumeRegistrationResponseResponse,
  DetachOrDeleteVolumeResponseResponse,
  ForbiddenResponseResponse,
  GetVolumeResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostVolumeRegistrationResponseResponse,
  PostVolumeResponseResponse,
} from '../components'

export const volumeHandler = new Hono()
  .get(
    '/volume/csi/:volumeId',
    describeRoute({
      operationId: 'GetVolume',
      responses: {
        '200': GetVolumeResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'x-nomad-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId',
    describeRoute({
      operationId: 'PostVolumeRegistration',
      responses: {
        '200': PostVolumeRegistrationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', CSIVolumeRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId',
    describeRoute({
      operationId: 'DeleteVolumeRegistration',
      responses: {
        '200': DeleteVolumeRegistrationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator('param', z.object({ volumeId: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId/:action',
    describeRoute({
      operationId: 'CreateVolume',
      responses: {
        '200': PostVolumeResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator('param', z.object({ volumeId: z.string(), action: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', CSIVolumeCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId/:action',
    describeRoute({
      operationId: 'DetachOrDeleteVolume',
      responses: {
        '200': DetachOrDeleteVolumeResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator('param', z.object({ volumeId: z.string(), action: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        node: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
