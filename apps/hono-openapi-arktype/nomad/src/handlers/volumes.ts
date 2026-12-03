import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CSISnapshotCreateRequestSchema,
  CSIVolumeRegisterRequestSchema,
  BadRequestResponseResponse,
  DeleteSnapshotResponseResponse,
  ForbiddenResponseResponse,
  GetExternalVolumesResponseResponse,
  GetSnapshotsResponseResponse,
  GetVolumesResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostSnapshotResponseResponse,
  PostVolumeResponseResponse,
} from '../components'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      operationId: 'GetVolumes',
      responses: {
        '200': GetVolumesResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
        'node_id?': 'string',
        'plugin_id?': 'string',
        'type?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    describeRoute({
      operationId: 'PostVolume',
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
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', CSIVolumeRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/external',
    describeRoute({
      operationId: 'GetExternalVolumes',
      responses: {
        '200': GetExternalVolumesResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
        'plugin_id?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/snapshot',
    describeRoute({
      operationId: 'GetSnapshots',
      responses: {
        '200': GetSnapshotsResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
        'plugin_id?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes/snapshot',
    describeRoute({
      operationId: 'PostSnapshot',
      responses: {
        '200': PostSnapshotResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', CSISnapshotCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/snapshot',
    describeRoute({
      operationId: 'DeleteSnapshot',
      responses: {
        '200': DeleteSnapshotResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Volumes'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'plugin_id?': 'string',
        'snapshot_id?': 'string',
      }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
