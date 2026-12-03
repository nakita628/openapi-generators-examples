import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(
                  type(
                    type(
                      type(
                        type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                          type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
                        ),
                      ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
                    ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
                  ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
                ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
                type(
                  type(
                    type(
                      type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                        type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
                      ),
                    ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
                  ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
                ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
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
      type(
        type(
          type(
            type(type(CreateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
              type(CreateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(CreateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
        ).or(type(CreateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
      ).or(type(CreateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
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
                type(
                  type(
                    type(
                      type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                        type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
                      ),
                    ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
                  ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
                ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
                type(
                  type(
                    type(
                      type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                        type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
                      ),
                    ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
                  ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
                ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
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
                type(
                  type(
                    type(
                      type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                        type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
                      ),
                    ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
                  ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
                ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type(
        type(
          type(
            type(type(UpdateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
              type(UpdateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(UpdateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
        ).or(type(UpdateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
      ).or(type(UpdateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
