import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const websocketHandler = new Hono()
  .get(
    '/websocket/attach',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        nodeName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/exec',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        nodeName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/kubernetes-shell',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/pod',
    sValidator(
      'query',
      z.object({
        endpointId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        namespace: z.string(),
        podName: z.string(),
        containerName: z.string(),
        command: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
