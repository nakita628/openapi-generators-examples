import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-20'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
