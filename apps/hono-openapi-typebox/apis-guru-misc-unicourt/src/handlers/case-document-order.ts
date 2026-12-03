import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderRequestSchema,
  ExceptionSchema,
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

export const caseDocumentOrderHandler = new Hono()
  .put(
    '/caseDocumentOrder',
    describeRoute({
      description: 'Add Case Document Order for requested Document Ids.',
      operationId: 'orderCaseDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    callbackGeneratedDate: null,
                    caseDocument: null,
                    caseDocumentId: 'CDOCdl27f64f1df850',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOim76295e4280R3',
                    caseDocumentOrderCallbackId: 'CBDOim76295e4280R3',
                    exception: null,
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'IN_PROGRESS',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseDocumentOrderCallbackSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sample400Callbacks: {
                  value: {
                    code: 'UN400',
                    details: 'Invalid request. Please check the `caseDocumentId`.',
                    message: 'INVALID_INPUT',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                sample402Response: {
                  value: {
                    code: 'UN402',
                    details:
                      'You have reached your limit of 2$ for Document Orders. Please contact support.',
                    message: 'PAYMENT_REQUIRED',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Payment Required',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Add Case Document Order for requested Document Ids.',
      tags: ['Case Documents API'],
    }),
    validator('json', toStandardSchemaV1(CaseDocumentOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseDocumentOrder/callbacks',
    describeRoute({
      description: 'Get Case Document Order Callback list for a requested Date.',
      operationId: 'getCaseDocumentOrderCallbacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks: {
                  value: {
                    callbackArray: [
                      {
                        callbackGeneratedDate: '2022-05-31T09:49:10+00:00',
                        caseDocument: null,
                        caseDocumentId: 'CDOCdldea56768c2e2',
                        caseDocumentOrderCallbackAPI:
                          'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOpOX6295e496mG3',
                        caseDocumentOrderCallbackId: 'CBDOpOX6295e496mG3',
                        exception: {
                          code: 'UN400',
                          details:
                            'Cannot accept caseDocumentOrder request as the requested document is already available in UniCourt Crowd Source Library.',
                          message: 'INVALID_INPUT',
                          object: 'Exception',
                        },
                        file: null,
                        object: 'CaseDocumentOrderCallback',
                        status: 'FAILURE',
                      },
                      {
                        callbackGeneratedDate: '2022-05-31T09:47:34+00:00',
                        caseDocument: {
                          addedToLibraryDate: '2022-05-31T09:47:34+00:00',
                          caseDocumentId: 'CDOCdl92245f38969c',
                          childDocumentIdArray: [],
                          description:
                            'JURY TRIAL; Judicial Officer: BELLAN, MELISSA; Hearing Time: 9:00 AM; Cancel Reason: BY COURT ADMINISTRATOR',
                          documentFiledDate: '2022-07-12T00:00:00+00:00',
                          downloadAPI:
                            'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdl92245f38969c',
                          estimatedOrderDuration: 'withinMinutes',
                          firstFetchDate: '2022-05-27T06:23:17+00:00',
                          inLibrary: true,
                          isPreviewAvailable: false,
                          name: 'CCL#2 JURY TRIAL LTR',
                          object: 'CaseDocument',
                          pages: null,
                          parentDocumentId: null,
                          previewDocument: null,
                          price: 0,
                          sortOrder: null,
                          sourceDataStatus: null,
                        },
                        caseDocumentId: 'CDOCdl92245f38969c',
                        caseDocumentOrderCallbackAPI:
                          'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOjxl6295e428mz3',
                        caseDocumentOrderCallbackId: 'CBDOjxl6295e428mz3',
                        exception: null,
                        file: {
                          expiryDate: '2022-07-08T09:41:39+00:00',
                          fileUrl:
                            'https://casedocs.unicourt.com/fl/mac/CDOCcrcfa6f5382361_1676967145.pdf?Expires=1677571948&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=VOYB8~Ox1MBwHQQM~R1WJhVh92aubgoMU48ObN4YPqGrhKFxfIg1yquS4BEqTkr5eQ2VepbUoAefwGBJxUYNGpblSvX7FfSV-VI6P~B6ZcIqPt1ZmeQBD6IDGTJN646mzAE~xDPmHvJgCUWtcfx4zOgWnKeDMpifnM7RqK3rhWPTtxbi-ue6C8o57TaJB~hXjfWTBcl2JIGDD8dg8fidGdoT2rlnhuP~nJbGQstetZ~rHI-w7sbOMU5PX8NyJYnCRE8LywWPRsfGjgyZ1U2imT1t~QzA1wWSTQFmupr65RB-o26XASDhlYWt2As8Dm7mFeKK1uwL1v5HAUkDzlS34A__',
                          name: 'CCL#2 JURY TRIAL LTR',
                          object: 'ExportFile',
                        },
                        object: 'CaseDocumentOrderCallback',
                        status: 'COMPLETE',
                      },
                      {
                        callbackGeneratedDate: '2022-05-31T09:47:30+00:00',
                        caseDocument: {
                          addedToLibraryDate: '2022-05-31T09:47:28+00:00',
                          caseDocumentId: 'CDOCdl27f64f1df850',
                          childDocumentIdArray: [],
                          description:
                            'JURY TRIAL; Judicial Officer: BELLAN, MELISSA; Hearing Time: 9:00 AM; Cancel Reason: BY COURT ADMINISTRATOR',
                          documentFiledDate: '2022-07-12T00:00:00+00:00',
                          downloadAPI:
                            'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdl27f64f1df850',
                          estimatedOrderDuration: 'withinMinutes',
                          firstFetchDate: '2022-05-27T06:23:17+00:00',
                          inLibrary: true,
                          isPreviewAvailable: false,
                          name: 'CCL#2 JURY TRIAL LTR',
                          object: 'CaseDocument',
                          pages: null,
                          parentDocumentId: null,
                          previewDocument: null,
                          price: 0,
                          sortOrder: null,
                          sourceDataStatus: null,
                        },
                        caseDocumentId: 'CDOCdl27f64f1df850',
                        caseDocumentOrderCallbackAPI:
                          'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOim76295e4280R3',
                        caseDocumentOrderCallbackId: 'CBDOim76295e4280R3',
                        exception: null,
                        file: {
                          expiryDate: '2022-07-08T09:41:39+00:00',
                          fileUrl:
                            'https://casedocs.unicourt.com/fl/mac/CDOCcrcfa6f5382361_1676967145.pdf?Expires=1677571948&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=VOYB8~Ox1MBwHQQM~R1WJhVh92aubgoMU48ObN4YPqGrhKFxfIg1yquS4BEqTkr5eQ2VepbUoAefwGBJxUYNGpblSvX7FfSV-VI6P~B6ZcIqPt1ZmeQBD6IDGTJN646mzAE~xDPmHvJgCUWtcfx4zOgWnKeDMpifnM7RqK3rhWPTtxbi-ue6C8o57TaJB~hXjfWTBcl2JIGDD8dg8fidGdoT2rlnhuP~nJbGQstetZ~rHI-w7sbOMU5PX8NyJYnCRE8LywWPRsfGjgyZ1U2imT1t~QzA1wWSTQFmupr65RB-o26XASDhlYWt2As8Dm7mFeKK1uwL1v5HAUkDzlS34A__',
                          name: 'CCL#2 JURY TRIAL LTR',
                          object: 'ExportFile',
                        },
                        object: 'CaseDocumentOrderCallback',
                        status: 'COMPLETE',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseDocumentOrderCallbackListResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 3,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseDocumentOrderCallbackListResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: { sample400Callbacks: { $ref: '#/components/examples/Invalid_Date' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Case Document Order Callback list for a requested Date.',
      tags: ['Case Documents API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String({ format: 'date-time', minLength: 25, maxLength: 25 })),
          status: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETE'),
              Type.Literal('FAILURE'),
            ]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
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
  .get(
    '/caseDocumentOrder/callbacks/:caseDocumentOrderCallbackId',
    describeRoute({
      description:
        'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
      operationId: 'getCaseDocumentOrderCallbackById',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleCallbacks10_pacerOptions: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:27:55+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCdg19b12d5b4858',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOnrb63f4808bjO3',
                    caseDocumentOrderCallbackId: 'CBDOnrb63f4808bjO3',
                    exception: {
                      code: 'UN400',
                      details: 'Please send the pacerOptions field with pacerUserId.',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks11_limitReachedPerDay: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T14:47:05+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCcr01adcbc19558',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDObHApQ63f4d9695',
                    caseDocumentOrderCallbackId: 'CBDObHApQ63f4d9695',
                    exception: {
                      code: 'UN203',
                      details:
                        'You have reached 100 caseDocument Order per day. Please contact support to increase this limit.',
                      message: 'LIMIT_REACHED',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks12_setPacerCredential: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:31:04+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCdg19b12d5b4858',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO63f481489xjSE0',
                    caseDocumentOrderCallbackId: 'CBDO63f481489xjSE0',
                    exception: {
                      code: 'UN400',
                      details: 'Please set your pacerCredential.',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks1_alreadyDownloaded: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:21:04+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCcrcfa6f5382361',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOZ63f47eeeAu3z1',
                    caseDocumentOrderCallbackId: 'CBDOZ63f47eeeAu3z1',
                    exception: {
                      code: 'UN400',
                      details:
                        'Cannot accept caseDocumentOrder request as the requested document is already available in UniCourt Crowd Source Library.',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks2_previewNotSupported: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:21:53+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCcrcfa6f5382361',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO63f47f21h1HqY0',
                    caseDocumentOrderCallbackId: 'CBDO63f47f21h1HqY0',
                    exception: {
                      code: 'UN501',
                      details:
                        'Preview caseDocumentOrder feature is not supported by the FL CTSS9b959bf25d7567 court.',
                      message: 'FEATURE_NOT_SUPPORTED',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks3_courtsiteDown: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:14:52+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCcca48451a0a47b',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOR63f47d7cylJG1',
                    caseDocumentOrderCallbackId: 'CBDOR63f47d7cylJG1',
                    exception: {
                      code: 'UN503',
                      details:
                        'caseDocumentOrder integration with FL CTSS7ed2ca42764519 court website is broken. Cannot accepts requests now.',
                      message: 'NOT_ACCEPTING_REQUESTS',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks4_previewAlreadyDownloaded: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:23:20+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCaga4553550156a',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOsn063f47f77Bc3',
                    caseDocumentOrderCallbackId: 'CBDOsn063f47f77Bc3',
                    exception: {
                      code: 'UN400',
                      details:
                        'Cannot accept preview caseDocumentOrder request as the requested preview document is already available in UniCourt Crowd Source Library.',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks5_maxCaseDocumentOrderAmount: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:24:26+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCaga4553550156a',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOk1wD63f47fbaa4',
                    caseDocumentOrderCallbackId: 'CBDOk1wD63f47fbaa4',
                    exception: {
                      code: 'UN400',
                      details:
                        'Cannot place this order because the total price 7.25 is more than the maxOrderCost 0 allowed',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks6_unavailableDocument: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:25:28+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCaq7429e304c427',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO63f47ff8ZtaIh0',
                    caseDocumentOrderCallbackId: 'CBDO63f47ff8ZtaIh0',
                    exception: {
                      code: 'UN101',
                      details: 'The Document is no longer available in the Court.',
                      message: 'NO_LONGER_AVAILABLE_IN_COURT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks7_previewComplete: {
                  value: {
                    callbackGeneratedDate: '2023-02-20T18:28:22+00:00',
                    caseDocument: {
                      addedToLibraryDate: null,
                      caseDocumentId: 'CDOCdr1ded0e5b311d',
                      childDocumentIdArray: [],
                      description:
                        '02/03/2023: Citation by Certified & First Class Mail Expedited Order Proceeding (TRC 106, 736)',
                      documentFiledDate: '2023-02-03T00:00:00+00:00',
                      downloadAPI: null,
                      estimatedOrderDuration: 'withinMinutes',
                      firstFetchDate: '2023-02-20T08:30:08+00:00',
                      inLibrary: false,
                      isPreviewAvailable: true,
                      name: 'Citation by Certified & First Class Mail Expedited Order Proceeding (TRC 106, 736)',
                      object: 'CaseDocument',
                      pages: 1,
                      parentDocumentId: null,
                      previewDocument: {
                        addedToLibraryDate: '2023-02-20T18:28:19+00:00',
                        downloadAPI:
                          'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdr1ded0e5b311d?isPreviewDocument=true',
                        inLibrary: true,
                        object: 'PreviewDocument',
                      },
                      price: 1.25,
                      sortOrder: 7,
                      sourceDataStatus: null,
                    },
                    caseDocumentId: 'CDOCdr1ded0e5b311d',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOgpo63f3a626TE3',
                    caseDocumentOrderCallbackId: 'CBDOgpo63f3a626TE3',
                    exception: null,
                    file: {
                      expiryDate: '2023-02-27T18:28:22+00:00',
                      fileUrl:
                        'https://casedocs.unicourt.com/tx/hrd/CDOCdr1ded0e5b311d_1676917699_PREVIEW.pdf?Expires=1677522502&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=X-w6sX7TF39MJXP22tM4rJszV9m4-U-wcFJfdU5ZR~nJh4aYmEAYko6WM3oYSHOMWuZEp3MacwsrySKwjp0IlIcxnpFba3zteZ~K-hqy1GPeYbwU02un20cMiDjEpGxTBEwUqOKbRxv4wIDdWi7G9NVXM8l808qNc28iEcFLafTrQCGncAn39HQwdM8LcT2PTYHLd~WnI3Tbxaf5TSWOBryeQeh3rnIazKacPALn1HclMJM6jCibaTKTvbYtz43p6lAc~Hkv~uZbbrZW9SmBYgejFjM5Vh1ZUgzFSKNqMQBkxFEw7dFTlNK6qpKxOXC6e5X-cwFAOZh0QmXRtlRejw__',
                      name: 'Citation by Certified & First Class Mail Expedited Order Proceeding (TRC 106, 736)',
                      object: 'ExportFile',
                    },
                    object: 'CaseDocumentOrderCallback',
                    status: 'COMPLETE',
                  },
                },
                sampleCallbacks8_invalidDocument: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:27:04+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCaga4553550156p',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOxN63f48058xts2',
                    caseDocumentOrderCallbackId: 'CBDOxN63f48058xts2',
                    exception: {
                      code: 'UN404',
                      details: 'Invalid caseDocumentId',
                      message: 'RESOURCE_NOT_FOUND',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks9_invalidPacerLogin: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:40:13+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCdg10312177f029',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOeQ863f48365Iv3',
                    caseDocumentOrderCallbackId: 'CBDOeQ863f48365Iv3',
                    exception: {
                      code: 'UN400',
                      details: 'PACER Login failed. Please try again.',
                      message: 'INVALID_INPUT',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
                sampleCallbacks_complete: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:12:28+00:00',
                    caseDocument: {
                      addedToLibraryDate: '2023-02-21T08:12:26+00:00',
                      caseDocumentId: 'CDOCcrcfa6f5382361',
                      childDocumentIdArray: [],
                      description: '02/16/2023 - COURT APPEARANCE RECORD',
                      documentFiledDate: '2023-02-16T00:00:00+00:00',
                      downloadAPI:
                        'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCcrcfa6f5382361',
                      estimatedOrderDuration: 'withinMinutes',
                      firstFetchDate: '2023-02-21T08:08:29+00:00',
                      inLibrary: true,
                      isPreviewAvailable: false,
                      name: 'COURT APPEARANCE RECORD',
                      object: 'CaseDocument',
                      pages: 1,
                      parentDocumentId: null,
                      previewDocument: null,
                      price: 0,
                      sortOrder: 47,
                      sourceDataStatus: null,
                    },
                    caseDocumentId: 'CDOCcrcfa6f5382361',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDOp2o7L63f47ce15',
                    caseDocumentOrderCallbackId: 'CBDOp2o7L63f47ce15',
                    exception: null,
                    file: {
                      expiryDate: '2023-02-28T08:12:28+00:00',
                      fileUrl:
                        'https://casedocs.unicourt.com/fl/mac/CDOCcrcfa6f5382361_1676967145.pdf?Expires=1677571948&Key-Pair-Id=K1K4HTY1FAWDYU&Signature=VOYB8~Ox1MBwHQQM~R1WJhVh92aubgoMU48ObN4YPqGrhKFxfIg1yquS4BEqTkr5eQ2VepbUoAefwGBJxUYNGpblSvX7FfSV-VI6P~B6ZcIqPt1ZmeQBD6IDGTJN646mzAE~xDPmHvJgCUWtcfx4zOgWnKeDMpifnM7RqK3rhWPTtxbi-ue6C8o57TaJB~hXjfWTBcl2JIGDD8dg8fidGdoT2rlnhuP~nJbGQstetZ~rHI-w7sbOMU5PX8NyJYnCRE8LywWPRsfGjgyZ1U2imT1t~QzA1wWSTQFmupr65RB-o26XASDhlYWt2As8Dm7mFeKK1uwL1v5HAUkDzlS34A__',
                      name: 'COURT APPEARANCE RECORD',
                      object: 'ExportFile',
                    },
                    object: 'CaseDocumentOrderCallback',
                    status: 'COMPLETE',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseDocumentOrderCallbackSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sample404Callbacks: {
                  value: {
                    code: 'UN404',
                    details: 'Invalid request. Please check the `caseDocumentOrderCallbackId`.',
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: {
                sample451Callbacks: {
                  value: {
                    callbackGeneratedDate: '2023-02-21T08:46:58+00:00',
                    caseDocument: null,
                    caseDocumentId: 'CDOCbe7888d4a978d2',
                    caseDocumentOrderCallbackAPI:
                      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO5J63f485005po2',
                    caseDocumentOrderCallbackId: 'CBDO5J63f485005po2',
                    exception: {
                      code: 'UN100',
                      details: 'Requested document is restricted in the court site.',
                      message: 'SEALED',
                      object: 'Exception',
                    },
                    file: null,
                    object: 'CaseDocumentOrderCallback',
                    status: 'FAILURE',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseDocumentOrderCallbackSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                Internal_Server_Error: {
                  value: {
                    code: 'UN500',
                    details: 'Something went wrong. Please retry again later.',
                    message: 'INTERNAL_SERVER_ERROR',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
      tags: ['Case Documents API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseDocumentOrderCallbackId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
