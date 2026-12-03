import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateCallDTOSchema, UpdateCallDTOSchema, DeleteCallDTOSchema } from '../components'

export const callHandler = new Hono()
  .get(
    '/call',
    sValidator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/call', sValidator('json', CreateCallDTOSchema), (c) => { throw new Error('Not implemented') })
  .get('/call/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/call/:id', sValidator('json', DeleteCallDTOSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/call/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateCallDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/call/:id/mono-recording', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/stereo-recording', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/video-recording', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/customer-recording', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/assistant-recording', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/pcap', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/call/:id/call-logs', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
