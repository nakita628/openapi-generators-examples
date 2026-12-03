import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      printout: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              date: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'The time that the letter has been send to the Printout Queue.',
                                  examples: ['2019-11-07T08:08:38.614Z'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description: 'The printout id.',
                                  examples: ['129313760000121'],
                                }),
                              ),
                              letter: Type.Optional(
                                Type.String({
                                  description: 'Letter Html body.',
                                  examples: ['<div> Welcome to...</div>'],
                                }),
                              ),
                              link: Type.Optional(Type.String({ examples: [''] })),
                              printer: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(
                                      Type.String({ examples: ['printer name'] }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({ examples: ['Printout Queue.'] }),
                                    ),
                                  },
                                  { description: 'The printer.' },
                                ),
                              ),
                              printout: Type.Optional(
                                Type.String({
                                  description: 'The printout name.',
                                  examples: ['Testing'],
                                }),
                              ),
                              size: Type.Optional(
                                Type.String({
                                  description: 'The size of the letter.',
                                  examples: ['3.6kb'],
                                }),
                              ),
                              source: Type.Optional(
                                Type.String({
                                  description: 'The user who printed the letter.',
                                  examples: ['Implementor, Ex Libris'],
                                }),
                              ),
                              status: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String({ examples: ['Pending'] })),
                                    value: Type.Optional(Type.String({ examples: ['Pending'] })),
                                  },
                                  {
                                    description:
                                      'Status of the printout (Pending/Printed/Canceled).',
                                  },
                                ),
                              ),
                            },
                            { description: 'Printout Object.' },
                          ),
                          { description: 'printout object.' },
                        ),
                      ),
                      total_record_count: Type.Optional(
                        Type.Integer({
                          description: 'The total number of printouts.',
                          examples: [''],
                        }),
                      ),
                    },
                    { description: 'A list of printouts.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          letter: Type.Optional(Type.String({ default: 'ALL' })),
          status: Type.Optional(Type.String({ default: 'ALL' })),
          printer_id: Type.Optional(Type.String({ default: 'ALL' })),
          printout_id: Type.Optional(Type.String({ default: 'ALL' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          letter: Type.Optional(Type.String({ default: 'ALL' })),
          status: Type.Optional(Type.String({ default: 'ALL' })),
          printer_id: Type.Optional(Type.String({ default: 'ALL' })),
          printout_id: Type.Optional(Type.String({ default: 'ALL' })),
          op: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ printout_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ printout_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ op: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      requested_resource: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              location: Type.Optional(
                                Type.Object(
                                  {
                                    call_number: Type.Optional(
                                      Type.String({
                                        description: 'Call number of the item.',
                                        examples: ['BD450 .T266 1989'],
                                      }),
                                    ),
                                    copy: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            alternative_call_number: Type.Optional(
                                              Type.String({
                                                description: 'Alternative call number.',
                                                examples: [''],
                                              }),
                                            ),
                                            barcode: Type.Optional(
                                              Type.String({
                                                description: "The item's barcode.",
                                                examples: ['38751000062809'],
                                              }),
                                            ),
                                            base_status: Type.Optional(
                                              Type.Object(
                                                {
                                                  desc: Type.Optional(Type.String()),
                                                  value: Type.Optional(
                                                    Type.String({ examples: ['0'] }),
                                                  ),
                                                },
                                                { description: '' },
                                              ),
                                            ),
                                            link: Type.Optional(Type.String({ examples: [''] })),
                                            pid: Type.Optional(
                                              Type.String({
                                                description: "The resource's pid.",
                                                examples: ['23321797470001021'],
                                              }),
                                            ),
                                            storage_location_id: Type.Optional(
                                              Type.String({
                                                description: "The item's storage location id.",
                                                examples: ['159111000'],
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'Specific copy of resource in a specific location.',
                                          },
                                        ),
                                        {
                                          description: 'Copies of resource in a specific location.',
                                        },
                                      ),
                                    ),
                                    holding_id: Type.Optional(
                                      Type.Object(
                                        {
                                          link: Type.Optional(Type.String()),
                                          value: Type.Optional(
                                            Type.String({ examples: ['22321797490001021'] }),
                                          ),
                                        },
                                        {
                                          description:
                                            'Holding pid, a unique holding id that the resource is associated with.',
                                        },
                                      ),
                                    ),
                                    library: Type.Optional(
                                      Type.Object(
                                        {
                                          desc: Type.Optional(Type.String()),
                                          value: Type.Optional(Type.String({ examples: ['TML'] })),
                                        },
                                        {
                                          description:
                                            'Library of the requested resource. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed).',
                                        },
                                      ),
                                    ),
                                    shelving_location: Type.Optional(
                                      Type.String({
                                        description: 'The location.',
                                        examples: ['STACK'],
                                      }),
                                    ),
                                  },
                                  { description: 'Location of the requested resource.' },
                                ),
                              ),
                              request: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      comment: Type.Optional(
                                        Type.String({
                                          description: 'The related note of the request.',
                                          examples: ['your request is important to us'],
                                        }),
                                      ),
                                      destination: Type.Optional(
                                        Type.Object(
                                          {
                                            desc: Type.Optional(Type.String()),
                                            value: Type.Optional(Type.String({ examples: [''] })),
                                          },
                                          {
                                            description:
                                              'The destination will be a library in most cases. However, it may at times be: A circulation desk (when the pickup location is a reading room) A Home/Office code, where the request is for personal delivery A Work Order department',
                                          },
                                        ),
                                      ),
                                      id: Type.Optional(
                                        Type.String({
                                          description: 'The identifier of the request in Alma.',
                                          examples: ['1117421001021'],
                                        }),
                                      ),
                                      link: Type.Optional(Type.String({ examples: [''] })),
                                      printed: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indication whether the request is printed.',
                                          examples: ['true'],
                                        }),
                                      ),
                                      reported: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Indication whether the request is reported.',
                                          examples: ['true'],
                                        }),
                                      ),
                                      request_date: Type.Optional(
                                        Type.String({
                                          format: 'date',
                                          description:
                                            'Deprecated - use request_time instead. The request date.',
                                          examples: ['2015-05-05Z'],
                                        }),
                                      ),
                                      request_sub_type: Type.Optional(
                                        Type.Object(
                                          {
                                            desc: Type.Optional(Type.String()),
                                            value: Type.Optional(Type.String({ examples: [''] })),
                                          },
                                          { description: 'The sub type of the request.' },
                                        ),
                                      ),
                                      request_time: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description:
                                            'The creation date and exact time of the request. Output parameter.',
                                          examples: ['2013-11-12T14:59:59.000Z'],
                                        }),
                                      ),
                                      request_type: Type.Union(
                                        [
                                          Type.Literal('BOOKING'),
                                          Type.Literal('DIGITIZATION'),
                                          Type.Literal('HOLD'),
                                          Type.Literal('MOVE'),
                                          Type.Literal('WORK_ORDER'),
                                        ],
                                        { description: '' },
                                      ),
                                      requester: Type.Optional(
                                        Type.Object(
                                          {
                                            desc: Type.Optional(Type.String()),
                                            value: Type.Optional(
                                              Type.String({ examples: ['John Smith'] }),
                                            ),
                                          },
                                          { description: 'A description of the requester.' },
                                        ),
                                      ),
                                    },
                                    { description: 'Request object.' },
                                  ),
                                  { description: 'Requests for resource.' },
                                ),
                              ),
                              resource_metadata: Type.Optional(
                                Type.Object(
                                  {
                                    author: Type.Optional(
                                      Type.String({
                                        description:
                                          'An entity primarily responsible for making the resource.',
                                        examples: ['Taylor, Charles, 1931-'],
                                      }),
                                    ),
                                    isbn: Type.Optional(
                                      Type.String({
                                        description: 'ISBN',
                                        examples: ['0674824253 (alk. paper)'],
                                      }),
                                    ),
                                    issn: Type.Optional(
                                      Type.String({ description: 'ISSN', examples: [''] }),
                                    ),
                                    mms_id: Type.Optional(
                                      Type.Object(
                                        {
                                          link: Type.Optional(Type.String()),
                                          value: Type.Optional(
                                            Type.String({ examples: ['99102122810001021'] }),
                                          ),
                                        },
                                        {
                                          description:
                                            'The MMS id of the resource. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                        },
                                      ),
                                    ),
                                    publication_place: Type.Optional(
                                      Type.String({
                                        description: 'Place of publication.',
                                        examples: ['Cambridge, Mass. :'],
                                      }),
                                    ),
                                    publication_year: Type.Optional(
                                      Type.String({
                                        description:
                                          'The year associated with the publication of the resource.',
                                        examples: ['1989'],
                                      }),
                                    ),
                                    publisher: Type.Optional(
                                      Type.String({
                                        description:
                                          'An entity responsible for making the resource available.',
                                        examples: ['Harvard University'],
                                      }),
                                    ),
                                    title: Type.Optional(
                                      Type.String({
                                        description: 'The resource title.',
                                        examples: [
                                          'Sources of the self : the making of the modern identity / Charles Taylor.',
                                        ],
                                      }),
                                    ),
                                  },
                                  { description: 'Metadata about the requested resource.' },
                                ),
                              ),
                            },
                            { description: 'Requested resource to be picked from the shelf.' },
                          ),
                          { description: 'Requested resource object.' },
                        ),
                      ),
                      total_record_count: Type.Optional(
                        Type.Integer({
                          description: 'The total number of requested resources.',
                          examples: [''],
                        }),
                      ),
                    },
                    { description: 'A list of requested resources.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          library: Type.String(),
          circ_desk: Type.String(),
          location: Type.Optional(Type.String({ default: '' })),
          order_by: Type.Optional(Type.String({ default: 'call_number' })),
          direction: Type.Optional(Type.String({ default: 'asc' })),
          pickup_inst: Type.Optional(Type.String({ default: '' })),
          reported: Type.Optional(Type.String({ default: '' })),
          printed: Type.Optional(Type.String({ default: '' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          library: Type.Optional(Type.String({ default: '' })),
          circ_desk: Type.Optional(Type.String({ default: '' })),
          op: Type.Optional(Type.String({ default: '' })),
          location: Type.Optional(Type.String({ default: '' })),
          pickup_inst: Type.Optional(Type.String({ default: '' })),
          reported: Type.Optional(Type.String({ default: '' })),
          printed: Type.Optional(Type.String({ default: '' })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      total_record_count: Type.Optional(
                        Type.Integer({
                          description:
                            'The total number of resource sharing requests in the given list.',
                          examples: [''],
                        }),
                      ),
                      user_resource_sharing_request: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              additional_barcode: Type.Optional(
                                Type.Array(Type.String({ examples: ['00023705571000021'] }), {
                                  description:
                                    'List of additional barcodes. Note that the first one appears in the main barcode field.',
                                }),
                              ),
                              additional_person_name: Type.Optional(
                                Type.String({
                                  description: 'The name of an additional contact.',
                                  examples: ['John Smith'],
                                }),
                              ),
                              agree_to_copyright_terms: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether the requester has agreed to the copyright terms. Mandatory for borrowing requests. Currently not relevant for lending requests.',
                                  examples: ['true'],
                                }),
                              ),
                              allow_other_formats: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether other formats besides the value in format field are acceptable. Default is false.',
                                  examples: ['true'],
                                }),
                              ),
                              author: Type.Optional(
                                Type.String({
                                  description: 'Author of the requested resource.',
                                  examples: ['John Smith'],
                                }),
                              ),
                              author_initials: Type.Optional(
                                Type.String({
                                  description: 'Author initials of the requested resource.',
                                  examples: ['J.S'],
                                }),
                              ),
                              barcode: Type.Optional(
                                Type.String({
                                  description: 'Barcode of the requested resource.',
                                  examples: ['00023705571000021'],
                                }),
                              ),
                              bib_note: Type.Optional(
                                Type.String({
                                  description: 'The note of the bibliographic record.',
                                  examples: [''],
                                }),
                              ),
                              call_number: Type.Optional(
                                Type.String({
                                  description:
                                    'The call number of the book. Indicates the library shelf on which the books are located.',
                                  examples: ['1'],
                                }),
                              ),
                              chapter: Type.Optional(
                                Type.String({
                                  description:
                                    'The chapter number in the journal that contains the article.',
                                  examples: ['4'],
                                }),
                              ),
                              chapter_author: Type.Optional(
                                Type.String({
                                  description: 'For a book chapter, the author of this chapter.',
                                  examples: ['John Smith'],
                                }),
                              ),
                              chapter_title: Type.Optional(
                                Type.String({
                                  description: 'For a book chapter, the title of this chapter.',
                                  examples: ['Chapter title'],
                                }),
                              ),
                              citation_type: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['BK'] })),
                                  },
                                  {
                                    description:
                                      "Type of the requested resource. For example, book or article. Mandatory for borrowing requests. Mandatory when creating a lending request unless mms_id is supplied. For borrowing requests, possible codes are listed in 'PhysicalReadingListCitationTypes' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BK / CR. For lending requests, possible codes are listed in PR_CitationType [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API): BOOK / JOURNAL.",
                                  },
                                ),
                              ),
                              copyright_status: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['APPROVED'] })),
                                  },
                                  {
                                    description:
                                      "The copyright status of the request. Relevant if requested format is Digital, and 'rs_borrower_copyright_management' in customer parameters is true. Possible options are listed in 'ResourceSharingCopyrightsStatus' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request. Relevant for GET, POST and PUT of borrowing requests, and GET of lending requests.",
                                  },
                                ),
                              ),
                              created_date: Type.Optional(
                                Type.String({
                                  format: 'date',
                                  description: 'The request creation date.',
                                  examples: ['2013-11-12Z'],
                                }),
                              ),
                              created_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'The request creation time.',
                                  examples: ['2019-12-18T14:36:48.659Z'],
                                }),
                              ),
                              doi: Type.Optional(
                                Type.String({
                                  description: 'The doi of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              edition: Type.Optional(
                                Type.String({
                                  description: 'The edition of the requested resource.',
                                  examples: ['1'],
                                }),
                              ),
                              editor: Type.Optional(
                                Type.String({
                                  description:
                                    'The editor of the book (typically used for books where chapters have different authors).',
                                  examples: ['John Smith'],
                                }),
                              ),
                              end_page: Type.Optional(
                                Type.String({
                                  description: 'The end page of the requested resource.',
                                  examples: ['49'],
                                }),
                              ),
                              external_id: Type.Optional(
                                Type.String({
                                  description:
                                    'External identifier of the resource sharing request. Mandatory when creating a lending request.',
                                  examples: ['12013330000874120'],
                                }),
                              ),
                              format: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['PHYSICAL'] })),
                                  },
                                  {
                                    description:
                                      'Format of the resource requested. For example, physical or digital. Mandatory. Possible codes are listed in RequestFormats [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                                  },
                                ),
                              ),
                              fund: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: [''] })),
                                  },
                                  {
                                    description:
                                      'The code of the fund. Not relevant for lending requests.',
                                  },
                                ),
                              ),
                              has_active_notes: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether the request has active notes. Output parameter.',
                                  examples: ['false'],
                                }),
                              ),
                              isbn: Type.Optional(
                                Type.String({
                                  description: 'ISBN of the requested resource.',
                                  examples: ['0674824253 (alk. paper)'],
                                }),
                              ),
                              issn: Type.Optional(
                                Type.String({
                                  description: 'ISSN of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              issue: Type.Optional(
                                Type.String({
                                  description: 'The issue of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              journal_title: Type.Optional(
                                Type.String({
                                  description:
                                    'The title of the journal. Relevant when an article is requested.',
                                  examples: ['Journal title'],
                                }),
                              ),
                              last_interest_date: Type.Optional(
                                Type.String({
                                  format: 'date',
                                  description: 'Last date the request is needed. Optional.',
                                  examples: ['2013-12-13Z'],
                                }),
                              ),
                              last_modified_date: Type.Optional(
                                Type.String({
                                  format: 'date',
                                  description:
                                    'Date by which the last change to the request was made.',
                                  examples: ['2015-10-11Z'],
                                }),
                              ),
                              last_modified_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'Time by which the last change to the request was made.',
                                  examples: ['2019-12-18T14:36:48.659Z'],
                                }),
                              ),
                              lcc_number: Type.Optional(
                                Type.String({
                                  description: 'The library of congress number of the book.',
                                  examples: ['102188800001'],
                                }),
                              ),
                              level_of_service: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.String({ examples: ['NORMAL_LOCAL'] }),
                                    ),
                                  },
                                  {
                                    description:
                                      "The code of the resource sharing request Level of Service. Possible options are listed in 'LevelOfService' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API), default is generated per request.",
                                  },
                                ),
                              ),
                              lost_damaged_fee: Type.Optional(
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              ),
                              maximum_fee: Type.Optional(
                                Type.Number({
                                  description:
                                    'Maximum fee the user is willing to pay for the request. Currently not relevant for lending requests.',
                                  examples: ['2000.0'],
                                }),
                              ),
                              mms_id: Type.Optional(
                                Type.String({
                                  description:
                                    'MMS ID of the requested resource. Borrowing request: this is relevant after physical material has arrived. Lending request: if supplied when creating a request, the request will be attached to this bib record. See [GET BIB API](https://developers.exlibrisgroup.com/alma/apis/bibs/GET/gwPcGly021om4RTvtjbPleCklCGxeYAf3JPdiJpJhUA=/af2fb69d-64f4-42bc-bb05-d8a0ae56936e).',
                                  examples: ['9933745180101020'],
                                }),
                              ),
                              need_patron_info: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether patron information is needed. Not relevant for lending requests.',
                                  examples: ['true'],
                                }),
                              ),
                              note: Type.Optional(
                                Type.String({ description: 'General note.', examples: [''] }),
                              ),
                              oclc_number: Type.Optional(
                                Type.String({
                                  description: 'The oclc number of the book.',
                                  examples: ['100100100'],
                                }),
                              ),
                              other_standard_id: Type.Optional(
                                Type.String({
                                  description: 'The other standard id of the requested resource.',
                                  examples: ['100100100'],
                                }),
                              ),
                              owner: Type.Optional(
                                Type.String({
                                  description:
                                    'The resource sharing library code. See [Get libraries API](https://developers.exlibrisgroup.com/alma/apis/conf/GET/gwPcGly021p29HpB7XTI4Dp4I8TKv6CAxBlD4LyRaVE=/37088dc9-c685-4641-bc7f-60b5ca7cabed). Borrowing request: Optional. Used only when there are more than one resource sharing library defined for the user. Lending request: Mandatory.',
                                  examples: ['John Smith'],
                                }),
                              ),
                              pages: Type.Optional(
                                Type.String({
                                  description: 'The relevant pages of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              part: Type.Optional(
                                Type.String({
                                  description: 'The part of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              partner: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(
                                      Type.String({ examples: ['10218885421021'] }),
                                    ),
                                  },
                                  {
                                    description:
                                      'The code of the partner related to this request. See [Get partners API](https://developers.exlibrisgroup.com/alma/apis/partners/GET/gwPcGly021piAVNPLaef7suP1zfa6Lui/8883ef41-c3b8-4792-9ff8-cb6b729d6e07). Mandatory when creating a lending request.',
                                  },
                                ),
                              ),
                              pickup_location: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['ONL'] })),
                                  },
                                  {
                                    description:
                                      'The pickup library code where the resource will be delivered. Relevant and mandatory for physical format delivery Borrowing request. Optional for digital format. Not relevant for lending requests.',
                                  },
                                ),
                              ),
                              pickup_location_type: Type.Optional(
                                Type.String({
                                  description:
                                    'The pickup location type. The pickup location type. Possible values are: LIBRARY, CIRCULATION_DESK.',
                                  examples: ['LIBRARY'],
                                }),
                              ),
                              place_of_publication: Type.Optional(
                                Type.String({
                                  description: 'The publication place of the requested resource.',
                                  examples: ['Cambridge, Mass. :'],
                                }),
                              ),
                              pmid: Type.Optional(
                                Type.String({
                                  description: 'The pmid of the requested resource.',
                                  examples: ['1284442031021'],
                                }),
                              ),
                              preferred_send_method: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['ARIEL'] })),
                                  },
                                  {
                                    description:
                                      "Preferred send method. Possible options are listed in 'ResourceSharingRequestSendMethod' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Currently not relevant for lending requests.",
                                  },
                                ),
                              ),
                              printed: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether the request is printed. Output parameter. Relevant for lending requests.',
                                  examples: ['true'],
                                }),
                              ),
                              publisher: Type.Optional(
                                Type.String({
                                  description: 'Publisher of the requested resource.',
                                  examples: ['John Smith'],
                                }),
                              ),
                              reading_room: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: [''] })),
                                  },
                                  {
                                    description:
                                      'The code of the reading room where the item will be picked up. Mandatory when for_reading_room_only is true. Not relevant for lending requests.',
                                  },
                                ),
                              ),
                              receive_cost: Type.Optional(
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              ),
                              remote_record_id: Type.Optional(
                                Type.String({
                                  description: 'The remote record id of the requested resource.',
                                  examples: ['100100100'],
                                }),
                              ),
                              reported: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether the request is reported. Output parameter. Relevant for lending requests.',
                                  examples: ['false'],
                                }),
                              ),
                              request_cost: Type.Optional(
                                Paths1almaws1v11taskLists1rs1lendingRequestsGetResponses200ContentApplication1jsonSchemaPropertiesUserResourceSharingRequestItemsPropertiesShippingCost,
                              ),
                              request_id: Type.Optional(
                                Type.String({
                                  description:
                                    'Internal identifier of the resource sharing request in Alma, generated by Alma. Should be used in subsequent queries regarding the request.',
                                  examples: ['1001966830001021'],
                                }),
                              ),
                              requested_language: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['ml'] })),
                                  },
                                  {
                                    description:
                                      'The requested language for the resource sharing request. Possible codes are the enabled fields in ResourceSharingLanguages [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Default is null.',
                                  },
                                ),
                              ),
                              requested_media: Type.Optional(
                                Type.String({
                                  description:
                                    "A description of the requested media. possible values are 1-7 (codes from request media code table), and the codes from 'AdditionalRequestedMedia' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). The valid values are according to the Requested media definition mapping table.",
                                  examples: ['1'],
                                }),
                              ),
                              requester: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['Jane doe'] })),
                                  },
                                  {
                                    description:
                                      'The primary identifier and full name of the requesting user. Relevant for borrowing requests. Not relevant for lending requests.',
                                  },
                                ),
                              ),
                              rs_note: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      content: Type.Optional(
                                        Type.String({
                                          description: "The note's text. Mandatory.",
                                          examples: [''],
                                        }),
                                      ),
                                      created_by: Type.Optional(
                                        Type.String({
                                          description: 'The creator of the note.',
                                          examples: [''],
                                        }),
                                      ),
                                      created_date: Type.Optional(
                                        Type.String({
                                          format: 'date',
                                          description:
                                            'The creation date of the note. Default is the current date.',
                                          examples: ['2024-05-30Z'],
                                        }),
                                      ),
                                    },
                                    { description: 'Specific related note.' },
                                  ),
                                  {
                                    description:
                                      'List of related notes that appear in the Notes tab in the UI..',
                                  },
                                ),
                              ),
                              series_title_number: Type.Optional(
                                Type.String({
                                  description: 'The series title number of the requested resource.',
                                  examples: ['100'],
                                }),
                              ),
                              shipping_cost: Type.Optional(
                                Type.Object(
                                  {
                                    currency: Type.Object(
                                      {
                                        desc: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String({ examples: ['USD'] })),
                                      },
                                      {
                                        description:
                                          "The currency. Possible values are listed in 'Currency_CT' [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).",
                                      },
                                    ),
                                    sum: Type.Number({
                                      description: 'The total sum.',
                                      examples: ['0.00'],
                                    }),
                                  },
                                  { description: '' },
                                ),
                              ),
                              source: Type.Optional(
                                Type.String({
                                  description: 'The source of the requested resource.',
                                  examples: [''],
                                }),
                              ),
                              specific_edition: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether edition is used in ISO Protocol and in Locate process. Default is true. Relevant when a book is requested.',
                                  examples: ['true'],
                                }),
                              ),
                              start_page: Type.Optional(
                                Type.String({
                                  description: 'The relevant start page of the requested resource.',
                                  examples: ['2'],
                                }),
                              ),
                              status: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['ACTIVE'] })),
                                  },
                                  {
                                    description:
                                      'The resource sharing request status. Borrowing request: Possible codes are listed in MandatoryBorrowingWorkflowSteps or OptionalBorrowingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Lending request: Possible codes are listed in MandatoryLendingWorkflowSteps or OptionalLendingWorkflowSteps [code tables](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API).',
                                  },
                                ),
                              ),
                              supplied_format: Type.Optional(
                                Type.Object(
                                  {
                                    desc: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: ['DIGITAL'] })),
                                  },
                                  {
                                    description:
                                      'Format of the supplied item. For example, physical or digital. Possible codes are listed in RequestFormats [code table](https://developers.exlibrisgroup.com/blog/Working-with-the-code-tables-API). Relevant only after the request is supplied.',
                                  },
                                ),
                              ),
                              text_email: Type.Optional(
                                Type.String({
                                  description:
                                    "Borrowing request: In use with alternative_address only. In use when sending in digital format. Lending request: Requester's Email.",
                                  examples: [''],
                                }),
                              ),
                              text_postal_1: Type.Optional(
                                Type.String({
                                  description:
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  examples: [''],
                                }),
                              ),
                              text_postal_2: Type.Optional(
                                Type.String({
                                  description:
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  examples: [''],
                                }),
                              ),
                              text_postal_3: Type.Optional(
                                Type.String({
                                  description:
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  examples: [''],
                                }),
                              ),
                              text_postal_4: Type.Optional(
                                Type.String({
                                  description:
                                    'In use with alternative_address only. Not relevant for lending requests.',
                                  examples: [''],
                                }),
                              ),
                              title: Type.Optional(
                                Type.String({
                                  description:
                                    'Title of the requested resource. Mandatory unless mms_id is supplied.',
                                  examples: ['Harry Potter'],
                                }),
                              ),
                              use_alternative_address: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'An indication of whether the delivery should be to an alternative address. Default is false. Not relevant for lending requests.',
                                  examples: ['false'],
                                }),
                              ),
                              user_request: Type.Optional(
                                Type.Object(
                                  {
                                    link: Type.Optional(Type.String()),
                                    value: Type.Optional(Type.String({ examples: [''] })),
                                  },
                                  {
                                    description:
                                      "The request linked to the resource sharing request. Borrowing requests: this is the related user request. Lending requests: this is the move/digitization request (if exists). See [GET user's request API](https://developers.exlibrisgroup.com/alma/apis/users/GET/gwPcGly021r0XQMGAttqcPPFoLNxBoEZbQsUC/MWTX7aNWi0EYKYFUfYyI8KvpG73JPdiJpJhUA=/0aa8d36f-53d6-48ff-8996-485b90b103e4).",
                                  },
                                ),
                              ),
                              volume: Type.Optional(
                                Type.String({
                                  description:
                                    'The volume number of the journal that contains the article.',
                                  examples: ['10'],
                                }),
                              ),
                              willing_to_pay: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indication whether patron is willing to pay. Currently not relevant for lending requests.',
                                  examples: ['false'],
                                }),
                              ),
                              year: Type.Optional(
                                Type.String({
                                  description: 'Publication date of the requested resource.',
                                  examples: ['2010'],
                                }),
                              ),
                            },
                            { description: 'Resource sharing request Object.' },
                          ),
                          { description: 'UserResourceSharingRequest object.' },
                        ),
                      ),
                    },
                    { description: 'A list of resource sharing requests.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          library: Type.Optional(Type.String({ default: '' })),
          status: Type.Optional(Type.String({ default: '' })),
          printed: Type.Optional(Type.String({ default: '' })),
          reported: Type.Optional(Type.String({ default: '' })),
          partner: Type.Optional(Type.String({ default: '' })),
          requested_format: Type.Optional(Type.String({ default: '' })),
          supplied_format: Type.Optional(Type.String({ default: '' })),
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
      toStandardSchemaV1(
        Type.Object({
          library: Type.Optional(Type.String({ default: '' })),
          op: Type.Optional(Type.String({ default: '' })),
          status: Type.Optional(Type.String({ default: '' })),
          printed: Type.Optional(Type.String({ default: '' })),
          reported: Type.Optional(Type.String({ default: '' })),
          partner: Type.Optional(Type.String({ default: '' })),
          requested_format: Type.Optional(Type.String({ default: '' })),
          supplied_format: Type.Optional(Type.String({ default: '' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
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
