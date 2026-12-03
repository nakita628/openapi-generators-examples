import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AvatarSchema,
  AvatarCreateSchema,
  AvatarReadSchema,
  GenericErrorResponse,
} from '../components'

export const avatarHandler = new Hono()
  .post(
    '/avatar',
    describeRoute({
      tags: ['avatar'],
      summary: '',
      operationId: 'CREATE_Avatar',
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      responses: {
        '200': {
          description:
            'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AvatarCreateSchema)) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AvatarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/avatar/:itemId',
    describeRoute({
      tags: ['avatar'],
      summary: '',
      operationId: 'READ_Avatar',
      description:
        'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
      responses: {
        '200': {
          description:
            'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AvatarReadSchema)) },
          },
          headers: {
            'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
            'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
            'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
          },
        },
        '400': GenericErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cache-control': Schema.optionalKey(Schema.String),
          'user-agent': Schema.String,
          'x-bunq-language': Schema.optionalKey(Schema.String),
          'x-bunq-region': Schema.optionalKey(Schema.String),
          'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
          'x-bunq-geolocation': Schema.optionalKey(Schema.String),
          'x-bunq-client-authentication': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
