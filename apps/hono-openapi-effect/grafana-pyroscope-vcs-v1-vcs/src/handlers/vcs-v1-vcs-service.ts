import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ConnectErrorSchema,
  VcsV1GetCommitRequestSchema,
  VcsV1GetCommitResponseSchema,
  VcsV1GetCommitsRequestSchema,
  VcsV1GetCommitsResponseSchema,
  VcsV1GetFileRequestSchema,
  VcsV1GetFileResponseSchema,
  VcsV1GithubAppRequestSchema,
  VcsV1GithubAppResponseSchema,
  VcsV1GithubLoginRequestSchema,
  VcsV1GithubLoginResponseSchema,
  VcsV1GithubRefreshRequestSchema,
  VcsV1GithubRefreshResponseSchema,
} from '../components'

export const vcsV1VcsServiceHandler = new Hono()
  .post(
    '/vcs.v1.VCSService/GetCommit',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommit',
      operationId: 'vcs.v1.VCSService.GetCommit',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GetCommitResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GetCommitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GetCommits',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GetCommits',
      operationId: 'vcs.v1.VCSService.GetCommits',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GetCommitsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GetCommitsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GetFile',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GetFile',
      operationId: 'vcs.v1.VCSService.GetFile',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GetFileResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GetFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubApp',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubApp',
      operationId: 'vcs.v1.VCSService.GithubApp',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GithubAppResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GithubAppRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubLogin',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubLogin',
      operationId: 'vcs.v1.VCSService.GithubLogin',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GithubLoginResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GithubLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vcs.v1.VCSService/GithubRefresh',
    describeRoute({
      tags: ['vcs.v1.VCSService'],
      summary: 'GithubRefresh',
      operationId: 'vcs.v1.VCSService.GithubRefresh',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VcsV1GithubRefreshResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connect-protocol-version': Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1)))
            .annotate({ description: 'Define the version of the Connect protocol' }),
          'connect-timeout-ms': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Define the timeout, in ms' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VcsV1GithubRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
