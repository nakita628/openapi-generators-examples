import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HouseSchema, ParliamentaryProcessSchema, SeriesMembershipTypeSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Business item with the ID specified')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/GovernmentOrganisation', (c) => { throw new Error('Not implemented') })
  .get('/api/SeriesMembership', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Treaty',
    sValidator(
      'query',
      v.partial(
        v.object({
          SearchText: v.pipe(
            v.nullable(v.string()),
            v.description('Treaties which contains the search text specified'),
          ),
          GovernmentOrganisationId: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                  v.minValue(1),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Treaties with the government organisation id specified'),
          ),
          Series: SeriesMembershipTypeSchema,
          ParliamentaryProcess: ParliamentaryProcessSchema,
          DebateScheduled: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which contain a scheduled debate'),
          ),
          MotionToNotRatify: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which contain a motion to not ratify'),
          ),
          RecommendedNotRatify: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which are recommended to not ratify'),
          ),
          House: HouseSchema,
          Skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to skip from the first, default is 0'),
          ),
          Take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to return, default is 20'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('Treaty with ID specified')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Business items belonging to treaty with the ID specified'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
