import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/:uuid', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator(
      'json',
      v.union([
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
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator('json', DTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator('json', StartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/stream', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid/talk',
    sValidator('param', v.object({ uuid: v.string() })),
    sValidator('json', StartTalkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/talk', sValidator('param', v.object({ uuid: v.string() })), (c) => { throw new Error('Not implemented') })
