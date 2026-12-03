import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { NetlicensingSchema } from '../components'

export const licensetemplateHandler = new Hono()
  .get(
    '/licensetemplate',
    describeRoute({
      description: 'Return a list of all License Templates for the current Vendor',
      operationId: 'listLicenseTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetlicensingSchema))),
            },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List License Templates',
      tags: ['License Template'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensetemplate',
    describeRoute({
      description: 'Creates a new License Template',
      operationId: 'createLicenseTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create License Template',
      tags: ['License Template'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
            }),
          automatic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
              }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported.',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
              }),
          ),
          hideLicenses: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
              }),
          ),
          licenseType: Schema.String.annotate({
            description:
              'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
          }),
          maxSessions: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'FLOATING' License Type." }),
          ),
          name: Schema.String.annotate({
            description: 'License Template name to create License Template object',
          }),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
            }),
          ),
          price: Schema.optionalKey(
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
              .annotate({
                description:
                  'Price for the License. If >0, it must always be accompanied by the currency specification.',
              }),
          ),
          productModuleNumber: Schema.String.annotate({
            description: 'Number of Product Module to create License Template object',
          }),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
            }),
          ),
          quota: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Quota' License Model." }),
          ),
          timeVolume: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Schema.optionalKey(
            Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description: "Return a License Template by 'licenseTemplateNumber'",
      operationId: 'getLicenseTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get License Template',
      tags: ['License Template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description:
        'Sets the provided properties to a License Template. Return an updated License Template',
      operationId: 'updateLicenseTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update License Template',
      tags: ['License Template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
              }),
          ),
          automatic: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
              }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported.',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
              }),
          ),
          hideLicenses: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
              }),
          ),
          licenseType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
            }),
          ),
          maxSessions: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'FLOATING' License Type." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name for the Licensed item' }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'New License Template number (update).' }),
          ),
          price: Schema.optionalKey(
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
              .annotate({
                description:
                  'Price for the License. If >0, it must always be accompanied by the currency specification.',
              }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model.",
            }),
          ),
          quota: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Quota' License Model." }),
          ),
          timeVolume: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Schema.optionalKey(
            Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description: "Delete a License Template by 'number'.",
      operationId: 'deleteLicenseTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Delete License Template',
      tags: ['License Template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseTemplateNumber: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCascade: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
