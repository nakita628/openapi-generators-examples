import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { RGDIDListRequestSchema } from '../components'

export const lookupHandler = new Hono()
  .get('/lookup/geneTypes', (c) => { throw new Error('Not implemented') })
  .post(
    '/lookup/id/map/EnsemblGene',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/EnsemblProtein',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblProtein/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/EnsemblTranscript',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblTranscript/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/GTEx',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GTEx/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/GenBankNucleotide',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GenBankNucleotide/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/GenBankProtein',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GenBankProtein/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/HGNC',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/HGNC/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/MGI',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/MGI/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/NCBIGene',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/NCBIGene/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/lookup/id/map/UniProt',
    sValidator('json', Schema.toStandardSchemaV1(RGDIDListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/UniProt/:rgdId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rgdId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/lookup/maps/:speciesTypeKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speciesTypeKey: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get('/lookup/speciesTypeKeys', (c) => { throw new Error('Not implemented') })
  .get(
    '/lookup/standardUnit/:accId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
