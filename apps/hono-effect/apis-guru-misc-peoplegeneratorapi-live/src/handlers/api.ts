import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/person/:number/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
