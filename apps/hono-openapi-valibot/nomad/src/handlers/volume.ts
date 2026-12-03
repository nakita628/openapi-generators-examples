import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ volumeId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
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
    validator('param', v.object({ volumeId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ volumeId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          force: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ volumeId: v.string(), action: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ volumeId: v.string(), action: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          node: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
