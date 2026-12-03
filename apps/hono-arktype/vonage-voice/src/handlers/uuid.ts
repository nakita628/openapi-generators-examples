import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid',
    sValidator('param', type({ uuid: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(UpdateCallRequestTransferNccoSchema).or(
                  UpdateCallRequestTransferAnswerUrlSchema,
                ),
              ).or(UpdateCallRequestHangupSchema),
            ).or(UpdateCallRequestMuteSchema),
          ).or(UpdateCallRequestUnmuteSchema),
        ).or(UpdateCallRequestEarmuffSchema),
      ).or(UpdateCallRequestUnearmuffSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/dtmf',
    sValidator('param', type({ uuid: 'string' })),
    sValidator('json', DTMFRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:uuid/stream',
    sValidator('param', type({ uuid: 'string' })),
    sValidator('json', StartStreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/stream', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/:uuid/talk',
    sValidator('param', type({ uuid: 'string' })),
    sValidator('json', StartTalkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:uuid/talk', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
