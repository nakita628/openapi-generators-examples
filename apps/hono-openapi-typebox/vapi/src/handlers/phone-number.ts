import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      Type.Intersect([
                        ByoPhoneNumberSchema,
                        Type.Object({ provider: Type.Literal('byo-phone-number') }),
                      ]),
                      Type.Intersect([
                        TwilioPhoneNumberSchema,
                        Type.Object({ provider: Type.Literal('twilio') }),
                      ]),
                      Type.Intersect([
                        VonagePhoneNumberSchema,
                        Type.Object({ provider: Type.Literal('vonage') }),
                      ]),
                      Type.Intersect([
                        VapiPhoneNumberSchema,
                        Type.Object({ provider: Type.Literal('vapi') }),
                      ]),
                      Type.Intersect([
                        TelnyxPhoneNumberSchema,
                        Type.Object({ provider: Type.Literal('telnyx') }),
                      ]),
                    ]),
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      ByoPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('byo-phone-number') }),
                    ]),
                    Type.Intersect([
                      TwilioPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('twilio') }),
                    ]),
                    Type.Intersect([
                      VonagePhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vonage') }),
                    ]),
                    Type.Intersect([
                      VapiPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vapi') }),
                    ]),
                    Type.Intersect([
                      TelnyxPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('telnyx') }),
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
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            CreateByoPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('byo-phone-number') }),
          ]),
          Type.Intersect([
            CreateTwilioPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('twilio') }),
          ]),
          Type.Intersect([
            CreateVonagePhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('vonage') }),
          ]),
          Type.Intersect([
            CreateVapiPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('vapi') }),
          ]),
          Type.Intersect([
            CreateTelnyxPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('telnyx') }),
          ]),
        ]),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      ByoPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('byo-phone-number') }),
                    ]),
                    Type.Intersect([
                      TwilioPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('twilio') }),
                    ]),
                    Type.Intersect([
                      VonagePhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vonage') }),
                    ]),
                    Type.Intersect([
                      VapiPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vapi') }),
                    ]),
                    Type.Intersect([
                      TelnyxPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('telnyx') }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      ByoPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('byo-phone-number') }),
                    ]),
                    Type.Intersect([
                      TwilioPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('twilio') }),
                    ]),
                    Type.Intersect([
                      VonagePhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vonage') }),
                    ]),
                    Type.Intersect([
                      VapiPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vapi') }),
                    ]),
                    Type.Intersect([
                      TelnyxPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('telnyx') }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      ByoPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('byo-phone-number') }),
                    ]),
                    Type.Intersect([
                      TwilioPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('twilio') }),
                    ]),
                    Type.Intersect([
                      VonagePhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vonage') }),
                    ]),
                    Type.Intersect([
                      VapiPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('vapi') }),
                    ]),
                    Type.Intersect([
                      TelnyxPhoneNumberSchema,
                      Type.Object({ provider: Type.Literal('telnyx') }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Intersect([
            UpdateByoPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('byo-phone-number') }),
          ]),
          Type.Intersect([
            UpdateTwilioPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('twilio') }),
          ]),
          Type.Intersect([
            UpdateVonagePhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('vonage') }),
          ]),
          Type.Intersect([
            UpdateVapiPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('vapi') }),
          ]),
          Type.Intersect([
            UpdateTelnyxPhoneNumberDTOSchema,
            Type.Object({ provider: Type.Literal('telnyx') }),
          ]),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
