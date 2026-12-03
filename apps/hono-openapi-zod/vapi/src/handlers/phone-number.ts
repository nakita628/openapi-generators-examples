import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.array(
                  z.xor([
                    z.intersection(
                      ByoPhoneNumberSchema,
                      z.object({ provider: z.literal('byo-phone-number') }),
                    ),
                    z.intersection(
                      TwilioPhoneNumberSchema,
                      z.object({ provider: z.literal('twilio') }),
                    ),
                    z.intersection(
                      VonagePhoneNumberSchema,
                      z.object({ provider: z.literal('vonage') }),
                    ),
                    z.intersection(
                      VapiPhoneNumberSchema,
                      z.object({ provider: z.literal('vapi') }),
                    ),
                    z.intersection(
                      TelnyxPhoneNumberSchema,
                      z.object({ provider: z.literal('telnyx') }),
                    ),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
                z.xor([
                  z.intersection(
                    ByoPhoneNumberSchema,
                    z.object({ provider: z.literal('byo-phone-number') }),
                  ),
                  z.intersection(
                    TwilioPhoneNumberSchema,
                    z.object({ provider: z.literal('twilio') }),
                  ),
                  z.intersection(
                    VonagePhoneNumberSchema,
                    z.object({ provider: z.literal('vonage') }),
                  ),
                  z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
                  z.intersection(
                    TelnyxPhoneNumberSchema,
                    z.object({ provider: z.literal('telnyx') }),
                  ),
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
      z.xor([
        z.intersection(
          CreateByoPhoneNumberDTOSchema,
          z.object({ provider: z.literal('byo-phone-number') }),
        ),
        z.intersection(
          CreateTwilioPhoneNumberDTOSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          CreateVonagePhoneNumberDTOSchema,
          z.object({ provider: z.literal('vonage') }),
        ),
        z.intersection(CreateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(
          CreateTelnyxPhoneNumberDTOSchema,
          z.object({ provider: z.literal('telnyx') }),
        ),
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
                z.xor([
                  z.intersection(
                    ByoPhoneNumberSchema,
                    z.object({ provider: z.literal('byo-phone-number') }),
                  ),
                  z.intersection(
                    TwilioPhoneNumberSchema,
                    z.object({ provider: z.literal('twilio') }),
                  ),
                  z.intersection(
                    VonagePhoneNumberSchema,
                    z.object({ provider: z.literal('vonage') }),
                  ),
                  z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
                  z.intersection(
                    TelnyxPhoneNumberSchema,
                    z.object({ provider: z.literal('telnyx') }),
                  ),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.xor([
                  z.intersection(
                    ByoPhoneNumberSchema,
                    z.object({ provider: z.literal('byo-phone-number') }),
                  ),
                  z.intersection(
                    TwilioPhoneNumberSchema,
                    z.object({ provider: z.literal('twilio') }),
                  ),
                  z.intersection(
                    VonagePhoneNumberSchema,
                    z.object({ provider: z.literal('vonage') }),
                  ),
                  z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
                  z.intersection(
                    TelnyxPhoneNumberSchema,
                    z.object({ provider: z.literal('telnyx') }),
                  ),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z.xor([
                  z.intersection(
                    ByoPhoneNumberSchema,
                    z.object({ provider: z.literal('byo-phone-number') }),
                  ),
                  z.intersection(
                    TwilioPhoneNumberSchema,
                    z.object({ provider: z.literal('twilio') }),
                  ),
                  z.intersection(
                    VonagePhoneNumberSchema,
                    z.object({ provider: z.literal('vonage') }),
                  ),
                  z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
                  z.intersection(
                    TelnyxPhoneNumberSchema,
                    z.object({ provider: z.literal('telnyx') }),
                  ),
                ]),
              ),
            },
          },
        },
      },
      tags: ['Phone Numbers'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.xor([
        z.intersection(
          UpdateByoPhoneNumberDTOSchema,
          z.object({ provider: z.literal('byo-phone-number') }),
        ),
        z.intersection(
          UpdateTwilioPhoneNumberDTOSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          UpdateVonagePhoneNumberDTOSchema,
          z.object({ provider: z.literal('vonage') }),
        ),
        z.intersection(UpdateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(
          UpdateTelnyxPhoneNumberDTOSchema,
          z.object({ provider: z.literal('telnyx') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
