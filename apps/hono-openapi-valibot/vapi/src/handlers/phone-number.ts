import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ByoPhoneNumberSchema,
  TwilioPhoneNumberSchema,
  VonagePhoneNumberSchema,
  VapiPhoneNumberSchema,
  TelnyxPhoneNumberSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  UpdateByoPhoneNumberDTOSchema,
  UpdateTwilioPhoneNumberDTOSchema,
  UpdateVonagePhoneNumberDTOSchema,
  UpdateVapiPhoneNumberDTOSchema,
  UpdateTelnyxPhoneNumberDTOSchema,
} from '../components'

export const phoneNumberHandler = new Hono()
  .get(
    '/phone-number',
    describeRoute({
      operationId: 'PhoneNumberController_findAll',
      summary: 'List Phone Numbers',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.union([
                    v.intersect([
                      ByoPhoneNumberSchema,
                      v.object({ provider: v.literal('byo-phone-number') }),
                    ]),
                    v.intersect([
                      TwilioPhoneNumberSchema,
                      v.object({ provider: v.literal('twilio') }),
                    ]),
                    v.intersect([
                      VonagePhoneNumberSchema,
                      v.object({ provider: v.literal('vonage') }),
                    ]),
                    v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
                    v.intersect([
                      TelnyxPhoneNumberSchema,
                      v.object({ provider: v.literal('telnyx') }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number',
    describeRoute({
      operationId: 'PhoneNumberController_create',
      summary: 'Create Phone Number',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    ByoPhoneNumberSchema,
                    v.object({ provider: v.literal('byo-phone-number') }),
                  ]),
                  v.intersect([
                    TwilioPhoneNumberSchema,
                    v.object({ provider: v.literal('twilio') }),
                  ]),
                  v.intersect([
                    VonagePhoneNumberSchema,
                    v.object({ provider: v.literal('vonage') }),
                  ]),
                  v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
                  v.intersect([
                    TelnyxPhoneNumberSchema,
                    v.object({ provider: v.literal('telnyx') }),
                  ]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'json',
      v.union([
        v.intersect([
          CreateByoPhoneNumberDTOSchema,
          v.object({ provider: v.literal('byo-phone-number') }),
        ]),
        v.intersect([
          CreateTwilioPhoneNumberDTOSchema,
          v.object({ provider: v.literal('twilio') }),
        ]),
        v.intersect([
          CreateVonagePhoneNumberDTOSchema,
          v.object({ provider: v.literal('vonage') }),
        ]),
        v.intersect([CreateVapiPhoneNumberDTOSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([
          CreateTelnyxPhoneNumberDTOSchema,
          v.object({ provider: v.literal('telnyx') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-number/:id',
    describeRoute({
      operationId: 'PhoneNumberController_findOne',
      summary: 'Get Phone Number',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    ByoPhoneNumberSchema,
                    v.object({ provider: v.literal('byo-phone-number') }),
                  ]),
                  v.intersect([
                    TwilioPhoneNumberSchema,
                    v.object({ provider: v.literal('twilio') }),
                  ]),
                  v.intersect([
                    VonagePhoneNumberSchema,
                    v.object({ provider: v.literal('vonage') }),
                  ]),
                  v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
                  v.intersect([
                    TelnyxPhoneNumberSchema,
                    v.object({ provider: v.literal('telnyx') }),
                  ]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-number/:id',
    describeRoute({
      operationId: 'PhoneNumberController_remove',
      summary: 'Delete Phone Number',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    ByoPhoneNumberSchema,
                    v.object({ provider: v.literal('byo-phone-number') }),
                  ]),
                  v.intersect([
                    TwilioPhoneNumberSchema,
                    v.object({ provider: v.literal('twilio') }),
                  ]),
                  v.intersect([
                    VonagePhoneNumberSchema,
                    v.object({ provider: v.literal('vonage') }),
                  ]),
                  v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
                  v.intersect([
                    TelnyxPhoneNumberSchema,
                    v.object({ provider: v.literal('telnyx') }),
                  ]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone-number/:id',
    describeRoute({
      operationId: 'PhoneNumberController_update',
      summary: 'Update Phone Number',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    ByoPhoneNumberSchema,
                    v.object({ provider: v.literal('byo-phone-number') }),
                  ]),
                  v.intersect([
                    TwilioPhoneNumberSchema,
                    v.object({ provider: v.literal('twilio') }),
                  ]),
                  v.intersect([
                    VonagePhoneNumberSchema,
                    v.object({ provider: v.literal('vonage') }),
                  ]),
                  v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
                  v.intersect([
                    TelnyxPhoneNumberSchema,
                    v.object({ provider: v.literal('telnyx') }),
                  ]),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.union([
        v.intersect([
          UpdateByoPhoneNumberDTOSchema,
          v.object({ provider: v.literal('byo-phone-number') }),
        ]),
        v.intersect([
          UpdateTwilioPhoneNumberDTOSchema,
          v.object({ provider: v.literal('twilio') }),
        ]),
        v.intersect([
          UpdateVonagePhoneNumberDTOSchema,
          v.object({ provider: v.literal('vonage') }),
        ]),
        v.intersect([UpdateVapiPhoneNumberDTOSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([
          UpdateTelnyxPhoneNumberDTOSchema,
          v.object({ provider: v.literal('telnyx') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
