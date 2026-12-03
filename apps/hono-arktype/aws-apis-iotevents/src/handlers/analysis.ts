import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StatesSchema, StateNameSchema } from '../components'

export const analysisHandler = new Hono()
  .get(
    '/analysis/detector-models/:analysisId',
    sValidator('param', type({ analysisId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analysis/detector-models/:analysisId/results',
    sValidator('param', type({ analysisId: 'string' })),
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analysis/detector-models/',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        detectorModelDefinition: type({
          'states?': type(StatesSchema).and(
            type('unknown').describe('Information about the states of the detector.'),
          ),
          'initialStateName?': type(StateNameSchema).and(
            type('unknown').describe(
              'The state that is entered at the creation of each detector (instance).',
            ),
          ),
        }).describe('Information that defines how a detector operates.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
