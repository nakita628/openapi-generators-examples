import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DTMFRequestSchema,
  StartStreamRequestSchema,
  StartTalkRequestSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
} from '../components'

export const uuidHandler = new Hono()
  .get('/:uuid', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator(
      'json',
      z.xor([
        UpdateCallRequestTransferNccoSchema,
        UpdateCallRequestTransferAnswerUrlSchema,
        UpdateCallRequestHangupSchema,
        UpdateCallRequestMuteSchema,
        UpdateCallRequestUnmuteSchema,
        UpdateCallRequestEarmuffSchema,
        UpdateCallRequestUnearmuffSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/dtmf',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', DTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', StartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/stream', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid/talk',
    sValidator('param', z.object({ uuid: z.string() })),
    sValidator('json', StartTalkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/talk', sValidator('param', z.object({ uuid: z.string() })), (c) => { throw new Error('Not implemented') })
