import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api/address', (c) => { throw new Error('Not implemented') })
  .get('/api/address/', (c) => { throw new Error('Not implemented') })
  .get('/api/lifestory', (c) => { throw new Error('Not implemented') })
  .get('/api/lifestory/', (c) => { throw new Error('Not implemented') })
  .get('/api/person', (c) => { throw new Error('Not implemented') })
  .get('/api/person/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/age', (c) => { throw new Error('Not implemented') })
  .get('/api/person/age/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/bloodtype', (c) => { throw new Error('Not implemented') })
  .get('/api/person/bloodtype/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/creditcardnumber', (c) => { throw new Error('Not implemented') })
  .get('/api/person/creditcardnumber/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/creditscore', (c) => { throw new Error('Not implemented') })
  .get('/api/person/creditscore/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/email', (c) => { throw new Error('Not implemented') })
  .get('/api/person/email/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/eyecolor', (c) => { throw new Error('Not implemented') })
  .get('/api/person/eyecolor/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/gender', (c) => { throw new Error('Not implemented') })
  .get('/api/person/gender/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/gpa', (c) => { throw new Error('Not implemented') })
  .get('/api/person/gpa/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/haschildren', (c) => { throw new Error('Not implemented') })
  .get('/api/person/haschildren/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/hasdegree', (c) => { throw new Error('Not implemented') })
  .get('/api/person/hasdegree/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/height', (c) => { throw new Error('Not implemented') })
  .get('/api/person/height/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/income', (c) => { throw new Error('Not implemented') })
  .get('/api/person/income/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/job', (c) => { throw new Error('Not implemented') })
  .get('/api/person/job/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/maritalstatus', (c) => { throw new Error('Not implemented') })
  .get('/api/person/maritalstatus/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/name', (c) => { throw new Error('Not implemented') })
  .get('/api/person/name/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/politicalleaning', (c) => { throw new Error('Not implemented') })
  .get('/api/person/politicalleaning/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/religion', (c) => { throw new Error('Not implemented') })
  .get('/api/person/religion/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/username', (c) => { throw new Error('Not implemented') })
  .get('/api/person/username/', (c) => { throw new Error('Not implemented') })
  .get('/api/person/weight', (c) => { throw new Error('Not implemented') })
  .get('/api/person/weight/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/person/:number',
    sValidator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number/',
    sValidator(
      'param',
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
