import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const locationsHandler = new Hono()
  .get(
    '/locations/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pageToken: Schema.optionalKey(Schema.String),
          geofenceId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
          ),
          name: Schema.optionalKey(Schema.String),
          street: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          postalCode: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          locationId: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
                ),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
                      ),
                    ),
                  ),
                ),
              ),
            ]),
          ),
          externalLocationId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'External location id in external cloud' }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
          description: 'Body for creating a location.',
          jsonSchemaExamples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              name: 'Rostock Port',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/v4',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/locations/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/locations/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
          description: 'Body for creating a location.',
          jsonSchemaExamples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              name: 'Rostock Port',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/v4/:locationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
