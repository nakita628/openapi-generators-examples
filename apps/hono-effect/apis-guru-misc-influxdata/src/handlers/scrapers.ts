import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  ScraperTargetRequestSchema,
} from '../components'

export const scrapersHandler = new Hono()
  .get(
    '/scrapers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScraperTargetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scrapers/:scraperTargetID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScraperTargetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/labels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/labels/:labelID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scraperTargetID: Schema.String, labelID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/members/:userID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrapers/:scraperTargetID/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrapers/:scraperTargetID/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrapers/:scraperTargetID/owners/:userID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
