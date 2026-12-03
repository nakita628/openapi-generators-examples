import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GenericStringSchema } from '../components'

export const operationGetShippingLabelActionGetShippingLabelHandler = new Hono()
  .get(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('GetShippingLabel'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        jobIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(GenericStringSchema),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name of the person responsible for shipping this package.',
            ),
          ),
        ),
        company: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of the company that will ship this package.'),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the phone number of the person responsible for shipping this package.',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of your country for the return address.'),
          ),
        ),
        stateOrProvince: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name of your state or your province for the return address.',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of your city for the return address.'),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('Specifies the postal code for the return address.')),
        ),
        street1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
            ),
          ),
        ),
        street2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
            ),
          ),
        ),
        street3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
            ),
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('GetShippingLabel'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    sValidator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('GetShippingLabel'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('GetShippingLabel'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
