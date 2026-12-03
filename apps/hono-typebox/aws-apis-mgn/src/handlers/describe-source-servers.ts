import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
} from '../components'

export const describeSourceServersHandler = new Hono().post(
  '/DescribeSourceServers',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      filters: Type.Optional(
        Type.Object(
          {
            applicationIDs: Type.Optional(
              Type.Intersect([
                DescribeSourceServersRequestApplicationIDsSchema,
                Type.Any({
                  description: 'Request to filter Source Servers list by application IDs.',
                }),
              ]),
            ),
            isArchived: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({ description: 'Request to filter Source Servers list by archived.' }),
              ]),
            ),
            lifeCycleStates: Type.Optional(
              Type.Intersect([
                LifeCycleStatesSchema,
                Type.Any({
                  description: 'Request to filter Source Servers list by life cycle states.',
                }),
              ]),
            ),
            replicationTypes: Type.Optional(
              Type.Intersect([
                ReplicationTypesSchema,
                Type.Any({
                  description: 'Request to filter Source Servers list by replication type.',
                }),
              ]),
            ),
            sourceServerIDs: Type.Optional(
              Type.Intersect([
                DescribeSourceServersRequestFiltersIDsSchema,
                Type.Any({
                  description: 'Request to filter Source Servers list by Source Server ID.',
                }),
              ]),
            ),
          },
          { description: 'Request to filter Source Servers list.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Request to filter Source Servers list by maximum results.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description: 'Request to filter Source Servers list by next token.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
