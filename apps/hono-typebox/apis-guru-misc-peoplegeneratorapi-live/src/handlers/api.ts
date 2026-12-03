import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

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
    tbValidator(
      'param',
      Type.Object({
        number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number/',
    tbValidator(
      'param',
      Type.Object({
        number: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
