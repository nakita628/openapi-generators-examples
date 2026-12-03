import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UpdateTokenRequestSchema,
  DeviceQuitRequestSchema,
  OnlineStatusResponseSchema,
  SystemUidsRequestSchema,
  SuccessResponseSchema,
  UpdatePluginNoRequestSchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/token',
    describeRoute({
      summary: 'Update User Token',
      description: 'Update authentication token for a user',
      tags: ['User'],
      responses: {
        '200': {
          description: 'Token updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/device_quit',
    describeRoute({
      summary: 'Force Device Quit',
      description: 'Force a user device to quit/disconnect',
      tags: ['User'],
      responses: {
        '200': {
          description: 'Device quit successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeviceQuitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/onlinestatus',
    describeRoute({
      summary: 'Get User Online Status',
      description: 'Get online status for multiple users',
      tags: ['User'],
      responses: {
        '200': {
          description: 'User online status',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnlineStatusResponseSchema))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/systemuids',
    describeRoute({
      summary: 'Get System UIDs',
      description: 'Get list of system user IDs',
      tags: ['User'],
      responses: {
        '200': {
          description: 'List of system UIDs',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.String).annotate({
                    jsonSchemaExamples: [['system', 'admin', 'bot']],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_add',
    describeRoute({
      summary: 'Add System UIDs',
      description: 'Add users to system UID list',
      tags: ['User'],
      responses: {
        '200': {
          description: 'System UIDs added successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_remove',
    describeRoute({
      summary: 'Remove System UIDs',
      description: 'Remove users from system UID list',
      tags: ['User'],
      responses: {
        '200': {
          description: 'System UIDs removed successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_add_to_cache',
    describeRoute({
      summary: 'Add System UIDs to Cache',
      description: 'Add system UIDs to cache only (internal use)',
      tags: ['User'],
      responses: {
        '200': {
          description: 'System UIDs added to cache successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/systemuids_remove_from_cache',
    describeRoute({
      summary: 'Remove System UIDs from Cache',
      description: 'Remove system UIDs from cache only (internal use)',
      tags: ['User'],
      responses: {
        '200': {
          description: 'System UIDs removed from cache successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SystemUidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/update_plugin_no',
    describeRoute({
      summary: 'Update Plugin Number',
      description: 'Update plugin number for a user',
      tags: ['User'],
      responses: {
        '200': {
          description: 'Plugin number updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(UpdatePluginNoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
