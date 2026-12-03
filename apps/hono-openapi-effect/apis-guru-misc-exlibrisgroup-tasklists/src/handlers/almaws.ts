import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const almawsHandler = new Hono()
  .get(
    '/almaws/v1/task-lists/printouts',
    describeRoute({
      description: 'This API returns a list of Printouts.',
      operationId: 'get/almaws/v1/task-lists/printouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    printout: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The time that the letter has been send to the Printout Queue.',
                              jsonSchemaExamples: ['2019-11-07T08:08:38.614Z'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The printout id.',
                              jsonSchemaExamples: ['129313760000121'],
                            }),
                          ),
                          letter: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Letter Html body.',
                              jsonSchemaExamples: ['<div> Welcome to...</div>'],
                            }),
                          ),
                          link: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          printer: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['printer name'] }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Printout Queue.'] }),
                              ),
                            }).annotate({ description: 'The printer.' }),
                          ),
                          printout: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The printout name.',
                              jsonSchemaExamples: ['Testing'],
                            }),
                          ),
                          size: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The size of the letter.',
                              jsonSchemaExamples: ['3.6kb'],
                            }),
                          ),
                          source: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The user who printed the letter.',
                              jsonSchemaExamples: ['Implementor, Ex Libris'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Pending'] }),
                              ),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Pending'] }),
                              ),
                            }).annotate({
                              description: 'Status of the printout (Pending/Printed/Canceled).',
                            }),
                          ),
                        }).annotate({ description: 'Printout Object.' }),
                      ).annotate({ description: 'printout object.' }),
                    ),
                    total_record_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'The total number of printouts.',
                        jsonSchemaExamples: [''],
                      }),
                    ),
                  }).annotate({ description: 'A list of printouts.' }),
                ),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printouts.xsd. See [here](/alma/apis/docs/xsd/rest_printouts.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n401666|40166410 - 'Invalid parameter.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve Printouts',
      tags: ['Printouts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          letter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printer_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printout_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts',
    describeRoute({
      description:
        'This API performs an action on printouts: mark as printed or canceled. 10,000 records can be handled in one requests. Only printouts which were updated will be returned.',
      operationId: 'post/almaws/v1/task-lists/printouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printouts.xsd. See [here](/alma/apis/docs/xsd/rest_printouts.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n401666|40166410 - 'Invalid parameter.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Printouts',
      tags: ['Printouts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          letter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printer_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          printout_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
          op: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/printouts/:printout_id',
    describeRoute({
      description: 'This Web service returns a Printout given a Printout ID.',
      operationId: 'get/almaws/v1/task-lists/printouts/{printout_id}',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printout.xsd. See [here](/alma/apis/docs/xsd/rest_printout.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: "Bad Request\n\n402896 - 'Invalid printout ID.'" },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve a Printout',
      tags: ['Printouts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ printout_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/printouts/:printout_id',
    describeRoute({
      description: 'This API operates on an printout. given a Printout ID.',
      operationId: 'post/almaws/v1/task-lists/printouts/{printout_id}',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1printouts/get/responses/200/content/application~1json/schema/properties/printout/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_printout.xsd. See [here](/alma/apis/docs/xsd/rest_printout.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402896 - 'Invalid printout ID.'\n\n40166410 - 'Invalid parameter.'\n\n40166412 - 'Failed to perform action.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Printout Service',
      tags: ['Printouts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ printout_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ op: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/requested-resources',
    describeRoute({
      description:
        'This API returns a list of requested resources to be picked from the shelf in Alma',
      operationId: 'get/almaws/v1/task-lists/requested-resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    requested_resource: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          location: Schema.optionalKey(
                            Schema.Struct({
                              call_number: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Call number of the item.',
                                  jsonSchemaExamples: ['BD450 .T266 1989'],
                                }),
                              ),
                              copy: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    alternative_call_number: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Alternative call number.',
                                        jsonSchemaExamples: [''],
                                      }),
                                    ),
                                    barcode: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: "The item's barcode.",
                                        jsonSchemaExamples: ['38751000062809'],
                                      }),
                                    ),
                                    base_status: Schema.optionalKey(
                                      Schema.Struct({
                                        desc: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(
                                          Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
                                        ),
                                      }).annotate({ description: '' }),
                                    ),
                                    link: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                                    ),
                                    pid: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: "The resource's pid.",
                                        jsonSchemaExamples: ['23321797470001021'],
                                      }),
                                    ),
                                    storage_location_id: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: "The item's storage location id.",
                                        jsonSchemaExamples: ['159111000'],
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'Specific copy of resource in a specific location.',
                                  }),
                                ).annotate({
                                  description: 'Copies of resource in a specific location.',
                                }),
                              ),
                              holding_id: Schema.optionalKey(
                                Schema.Struct({
                                  link: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['22321797490001021'],
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Holding pid, a unique holding id that the resource is associated with.',
                                }),
                              ),
                              library: Schema.optionalKey(
                                Schema.Struct({
                                  desc: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.String.annotate({ jsonSchemaExamples: ['TML'] }),
                                  ),
                                }).annotate({
                                  description:
                                    'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                                }),
                              ),
                              shelving_location: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The location.',
                                  jsonSchemaExamples: ['STACK'],
                                }),
                              ),
                            }).annotate({ description: 'Location of the requested resource.' }),
                          ),
                          request: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                comment: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The related note of the request.',
                                    jsonSchemaExamples: ['your request is important to us'],
                                  }),
                                ),
                                destination: Schema.optionalKey(
                                  Schema.Struct({
                                    desc: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                                    ),
                                  }).annotate({
                                    description:
                                      'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The identifier of the request in Alma.',
                                    jsonSchemaExamples: ['1117421001021'],
                                  }),
                                ),
                                link: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                                ),
                                printed: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'Indication whether the request is printed.',
                                    jsonSchemaExamples: ['true'],
                                  }),
                                ),
                                reported: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'Indication whether the request is reported.',
                                    jsonSchemaExamples: ['true'],
                                  }),
                                ),
                                request_date: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Deprecated - use request_time instead. The request date.',
                                    jsonSchemaExamples: ['2015-05-05Z'],
                                  }),
                                ),
                                request_sub_type: Schema.optionalKey(
                                  Schema.Struct({
                                    desc: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                                    ),
                                  }).annotate({ description: 'The sub type of the request.' }),
                                ),
                                request_time: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'The creation date and exact time of the request. Output parameter.',
                                    jsonSchemaExamples: ['2013-11-12T14:59:59.000Z'],
                                  }),
                                ),
                                request_type: Schema.Literals([
                                  'BOOKING',
                                  'DIGITIZATION',
                                  'HOLD',
                                  'MOVE',
                                  'WORK_ORDER',
                                ]).annotate({ description: '' }),
                                requester: Schema.optionalKey(
                                  Schema.Struct({
                                    desc: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['John Smith'],
                                      }),
                                    ),
                                  }).annotate({ description: 'A description of the requester.' }),
                                ),
                              }).annotate({ description: 'Request object.' }),
                            ).annotate({ description: 'Requests for resource.' }),
                          ),
                          resource_metadata: Schema.optionalKey(
                            Schema.Struct({
                              author: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'An entity primarily responsible for making the resource.',
                                  jsonSchemaExamples: ['Taylor, Charles, 1931-'],
                                }),
                              ),
                              isbn: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'ISBN',
                                  jsonSchemaExamples: ['0674824253 (alk. paper)'],
                                }),
                              ),
                              issn: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'ISSN',
                                  jsonSchemaExamples: [''],
                                }),
                              ),
                              mms_id: Schema.optionalKey(
                                Schema.Struct({
                                  link: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['99102122810001021'],
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                }),
                              ),
                              publication_place: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Place of publication.',
                                  jsonSchemaExamples: ['Cambridge, Mass. :'],
                                }),
                              ),
                              publication_year: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The year associated with the publication of the resource.',
                                  jsonSchemaExamples: ['1989'],
                                }),
                              ),
                              publisher: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'An entity responsible for making the resource available.',
                                  jsonSchemaExamples: ['Harvard University'],
                                }),
                              ),
                              title: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The resource title.',
                                  jsonSchemaExamples: [
                                    'Sources of the self : the making of the modern identity / Charles Taylor.',
                                  ],
                                }),
                              ),
                            }).annotate({ description: 'Metadata about the requested resource.' }),
                          ),
                        }).annotate({
                          description: 'Requested resource to be picked from the shelf.',
                        }),
                      ).annotate({ description: 'Requested resource object.' }),
                    ),
                    total_record_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'The total number of requested resources.',
                        jsonSchemaExamples: [''],
                      }),
                    ),
                  }).annotate({ description: 'A list of requested resources.' }),
                ),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_requested_resources.xsd. See [here](/alma/apis/docs/xsd/rest_requested_resources.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Requested Resources',
      tags: ['Requested Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String,
          circ_desk: Schema.String,
          location: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('call_number')),
          ),
          direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
          pickup_inst: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/requested-resources',
    describeRoute({
      description:
        'This API performs an action on requested resources that are on the shelf in Alma',
      operationId: 'post/almaws/v1/task-lists/requested-resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1requested-resources/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_requested_resources.xsd. See [here](/alma/apis/docs/xsd/rest_requested_resources.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Requested Resources',
      tags: ['Requested Resources'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          circ_desk: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          op: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          location: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          pickup_inst: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/rs/lending-requests',
    describeRoute({
      description: 'This API returns a list of lending requests in Alma',
      operationId: 'get/almaws/v1/task-lists/rs/lending-requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total_record_count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description:
                            'The total number of resource sharing requests in the given list.',
                          jsonSchemaExamples: [''],
                        }),
                    ),
                    user_resource_sharing_request: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          additional_barcode: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ jsonSchemaExamples: ['00023705571000021'] }),
                            ).annotate({
                              description:
                                'List of additional barcodes. Note that the first one appears in the main barcode field.',
                            }),
                          ),
                          additional_person_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The name of an additional contact.',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          agree_to_copyright_terms: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                              jsonSchemaExamples: ['true'],
                            }),
                          ),
                          allow_other_formats: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                              jsonSchemaExamples: ['true'],
                            }),
                          ),
                          author: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Author of the requested resource.',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          author_initials: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Author initials of the requested resource.',
                              jsonSchemaExamples: ['J.S'],
                            }),
                          ),
                          barcode: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Barcode of the requested resource.',
                              jsonSchemaExamples: ['00023705571000021'],
                            }),
                          ),
                          bib_note: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The note of the bibliographic record.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          call_number: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The call number of the book. Indicates the library shelf on which the books are located.',
                              jsonSchemaExamples: ['1'],
                            }),
                          ),
                          chapter: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The chapter number in the journal that contains the article.',
                              jsonSchemaExamples: ['4'],
                            }),
                          ),
                          chapter_author: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For a book chapter, the author of this chapter.',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          chapter_title: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'For a book chapter, the title of this chapter.',
                              jsonSchemaExamples: ['Chapter title'],
                            }),
                          ),
                          citation_type: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['BK'] }),
                              ),
                            }).annotate({
                              description:
                                "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                            }),
                          ),
                          copyright_status: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['APPROVED'] }),
                              ),
                            }).annotate({
                              description:
                                "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                            }),
                          ),
                          created_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The request creation date.',
                              jsonSchemaExamples: ['2013-11-12Z'],
                            }),
                          ),
                          created_time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The request creation time.',
                              jsonSchemaExamples: ['2019-12-18T14:36:48.659Z'],
                            }),
                          ),
                          doi: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The doi of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          edition: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The edition of the requested resource.',
                              jsonSchemaExamples: ['1'],
                            }),
                          ),
                          editor: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The editor of the book (typically used for books where chapters have different authors).',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          end_page: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The end page of the requested resource.',
                              jsonSchemaExamples: ['49'],
                            }),
                          ),
                          external_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                              jsonSchemaExamples: ['12013330000874120'],
                            }),
                          ),
                          format: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['PHYSICAL'] }),
                              ),
                            }).annotate({
                              description:
                                'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                            }),
                          ),
                          fund: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: [''] }),
                              ),
                            }).annotate({
                              description:
                                'The code of the fund. Not relevant for lending requests.',
                            }),
                          ),
                          has_active_notes: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether the request has active notes. Output parameter.',
                              jsonSchemaExamples: ['false'],
                            }),
                          ),
                          isbn: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'ISBN of the requested resource.',
                              jsonSchemaExamples: ['0674824253 (alk. paper)'],
                            }),
                          ),
                          issn: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'ISSN of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          issue: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The issue of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          journal_title: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The title of the journal. Relevant when an article is requested.',
                              jsonSchemaExamples: ['Journal title'],
                            }),
                          ),
                          last_interest_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'Last date the request is needed. Optional.',
                              jsonSchemaExamples: ['2013-12-13Z'],
                            }),
                          ),
                          last_modified_date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'Date by which the last change to the request was made.',
                              jsonSchemaExamples: ['2015-10-11Z'],
                            }),
                          ),
                          last_modified_time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time by which the last change to the request was made.',
                              jsonSchemaExamples: ['2019-12-18T14:36:48.659Z'],
                            }),
                          ),
                          lcc_number: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The library of congress number of the book.',
                              jsonSchemaExamples: ['102188800001'],
                            }),
                          ),
                          level_of_service: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['NORMAL_LOCAL'] }),
                              ),
                            }).annotate({
                              description:
                                "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                            }),
                          ),
                          lost_damaged_fee: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                            ),
                          ),
                          maximum_fee: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description:
                                'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                              jsonSchemaExamples: ['2000.0'],
                            }),
                          ),
                          mms_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                              jsonSchemaExamples: ['9933745180101020'],
                            }),
                          ),
                          need_patron_info: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether patron information is needed. Not relevant for lending requests.',
                              jsonSchemaExamples: ['true'],
                            }),
                          ),
                          note: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'General note.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          oclc_number: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The oclc number of the book.',
                              jsonSchemaExamples: ['100100100'],
                            }),
                          ),
                          other_standard_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The other standard id of the requested resource.',
                              jsonSchemaExamples: ['100100100'],
                            }),
                          ),
                          owner: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          pages: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The relevant pages of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          part: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The part of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          partner: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['10218885421021'] }),
                              ),
                            }).annotate({
                              description:
                                'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                            }),
                          ),
                          pickup_location: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['ONL'] }),
                              ),
                            }).annotate({
                              description:
                                'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                            }),
                          ),
                          pickup_location_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                              jsonSchemaExamples: ['LIBRARY'],
                            }),
                          ),
                          place_of_publication: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The publication place of the requested resource.',
                              jsonSchemaExamples: ['Cambridge, Mass. :'],
                            }),
                          ),
                          pmid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The pmid of the requested resource.',
                              jsonSchemaExamples: ['1284442031021'],
                            }),
                          ),
                          preferred_send_method: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['ARIEL'] }),
                              ),
                            }).annotate({
                              description:
                                "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                            }),
                          ),
                          printed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                              jsonSchemaExamples: ['true'],
                            }),
                          ),
                          publisher: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Publisher of the requested resource.',
                              jsonSchemaExamples: ['John Smith'],
                            }),
                          ),
                          reading_room: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: [''] }),
                              ),
                            }).annotate({
                              description:
                                'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                            }),
                          ),
                          receive_cost: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                            ),
                          ),
                          remote_record_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The remote record id of the requested resource.',
                              jsonSchemaExamples: ['100100100'],
                            }),
                          ),
                          reported: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                              jsonSchemaExamples: ['false'],
                            }),
                          ),
                          request_cost: Schema.optionalKey(
                            Schema.suspend(
                              () =>
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                            ),
                          ),
                          request_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                              jsonSchemaExamples: ['1001966830001021'],
                            }),
                          ),
                          requested_language: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['ml'] }),
                              ),
                            }).annotate({
                              description:
                                'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                            }),
                          ),
                          requested_media: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                              jsonSchemaExamples: ['1'],
                            }),
                          ),
                          requester: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Jane doe'] }),
                              ),
                            }).annotate({
                              description:
                                'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                            }),
                          ),
                          rs_note: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                content: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: "The note's text. Mandatory.",
                                    jsonSchemaExamples: [''],
                                  }),
                                ),
                                created_by: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The creator of the note.',
                                    jsonSchemaExamples: [''],
                                  }),
                                ),
                                created_date: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'The creation date of the note. Default is the current date.',
                                    jsonSchemaExamples: ['2024-05-30Z'],
                                  }),
                                ),
                              }).annotate({ description: 'Specific related note.' }),
                            ).annotate({
                              description:
                                'List of related notes that appear in the Notes tab in the UI..',
                            }),
                          ),
                          series_title_number: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The series title number of the requested resource.',
                              jsonSchemaExamples: ['100'],
                            }),
                          ),
                          shipping_cost: Schema.optionalKey(
                            Schema.Struct({
                              currency: Schema.Struct({
                                desc: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['USD'] }),
                                ),
                              }).annotate({
                                description:
                                  "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                              }),
                              sum: Schema.Number.annotate({
                                description: 'The total sum.',
                                jsonSchemaExamples: ['0.00'],
                              }),
                            }).annotate({ description: '' }),
                          ),
                          source: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The source of the requested resource.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          specific_edition: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                              jsonSchemaExamples: ['true'],
                            }),
                          ),
                          start_page: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The relevant start page of the requested resource.',
                              jsonSchemaExamples: ['2'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['ACTIVE'] }),
                              ),
                            }).annotate({
                              description:
                                'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                            }),
                          ),
                          supplied_format: Schema.optionalKey(
                            Schema.Struct({
                              desc: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['DIGITAL'] }),
                              ),
                            }).annotate({
                              description:
                                'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                            }),
                          ),
                          text_email: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          text_postal_1: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'In use with alternative_address only. Not relevant for lending requests.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          text_postal_2: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'In use with alternative_address only. Not relevant for lending requests.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          text_postal_3: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'In use with alternative_address only. Not relevant for lending requests.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          text_postal_4: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'In use with alternative_address only. Not relevant for lending requests.',
                              jsonSchemaExamples: [''],
                            }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Title of the requested resource. Mandatory unless mms_id is supplied.',
                              jsonSchemaExamples: ['Harry Potter'],
                            }),
                          ),
                          use_alternative_address: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                              jsonSchemaExamples: ['false'],
                            }),
                          ),
                          user_request: Schema.optionalKey(
                            Schema.Struct({
                              link: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: [''] }),
                              ),
                            }).annotate({
                              description:
                                "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                            }),
                          ),
                          volume: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The volume number of the journal that contains the article.',
                              jsonSchemaExamples: ['10'],
                            }),
                          ),
                          willing_to_pay: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                              jsonSchemaExamples: ['false'],
                            }),
                          ),
                          year: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Publication date of the requested resource.',
                              jsonSchemaExamples: ['2010'],
                            }),
                          ),
                        }).annotate({ description: 'Resource sharing request Object.' }),
                      ).annotate({ description: 'UserResourceSharingRequest object.' }),
                    ),
                  }).annotate({ description: 'A list of resource sharing requests.' }),
                ),
              ),
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_user_resource_sharing_requests.xsd. See [here](/alma/apis/docs/xsd/rest_user_resource_sharing_requests.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get Lending Requests',
      tags: ['Lending Requests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          partner: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          requested_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          supplied_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/rs/lending-requests',
    describeRoute({
      description:
        'This API preforms the requested action on a list (specified by given filters) of lending requests in Alma',
      operationId: 'post/almaws/v1/task-lists/rs/lending-requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema/properties/user_resource_sharing_request/items',
              },
            },
            'application/xml': {
              schema: {
                $ref: '#/paths/~1almaws~1v1~1task-lists~1rs~1lending-requests/get/responses/200/content/application~1json/schema/properties/user_resource_sharing_request/items',
              },
            },
          },
          description:
            'OK - This method returns an object based on rest_user_resource_sharing_request.xsd. See [here](/alma/apis/docs/xsd/rest_user_resource_sharing_request.xsd)',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': {
          description:
            "Bad Request\n\n402119 - 'General error.'\n\n401666 - 'X parameter is not valid.'\n\n401664 - 'Mandatory field is missing: X.'\n\n40166414 - 'The parameter 'X' is mandatory. Valid options are: Y.'",
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Act on Lending Requests',
      tags: ['Lending Requests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          op: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          printed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          reported: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          partner: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          requested_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          supplied_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/almaws/v1/task-lists/test',
    describeRoute({
      description:
        'This API is used to test if the API key was configured correctly.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>GET - OK - institutionCode: 01ABC_INST</test>',
      operationId: 'get/almaws/v1/task-lists/test',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: 'Bad Request\n\n' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'GET Task-lists Test API',
      tags: ['Test'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/almaws/v1/task-lists/test',
    describeRoute({
      description:
        'This API is used to test if the API key was configured correctly, including read/write permissions.It returns a short XML (no schema available - the output is subject to changes) with the following structure:<test>POST - OK</test>',
      operationId: 'post/almaws/v1/task-lists/test',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'OK',
          headers: { 'X-Exl-Api-Remaining': { $ref: '#/components/headers/remaining' } },
        },
        '400': { description: 'Bad Request\n\n' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'POST Task-lists Test API',
      tags: ['Test'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
