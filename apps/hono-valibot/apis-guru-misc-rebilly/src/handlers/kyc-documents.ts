import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddressMatchesSchema,
  IdentityMatchesSchema,
  KycDocument2Schema,
  KycDocumentRejectionSchema,
  ResourceIdSchema,
} from '../components'

export const kycDocumentsHandler = new Hono()
  .get(
    '/kyc-documents',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.string(),
          sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents',
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', KycDocument2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kyc-documents/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kyc-documents/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', KycDocument2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/acceptance',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/matches',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', v.union([IdentityMatchesSchema, AddressMatchesSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/rejection',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    sValidator('json', KycDocumentRejectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kyc-documents/:id/review',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
    ),
    sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
