import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { NoticesModel } from './model'

export const notices = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/notices', ({ query }) => { throw new Error('Not implemented') }, {
    query: NoticesModel.get_notices_notices_getQuery,
    response: { 200: NoticesModel.get_notices_notices_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Notices'],
      summary: 'Get Notices',
      description:
        '**Access:** Admin role required.\n\nGet notices, most severe first.\n\nArgs:\n    include_hidden: Also return acknowledged and muted notices, for the\n        hidden list\n\nReturns:\n    The notices',
      operationId: 'get_notices_notices_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/notices/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: NoticesModel.get_notice_stats_notices_stats_getResponse200 },
    detail: {
      tags: ['Notices'],
      summary: 'Get Notice Stats',
      description:
        '**Access:** Admin role required.\n\nGet lifetime occurrence counts per notice kind.',
      operationId: 'get_notice_stats_notices_stats_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/notices/muted_checks', () => { throw new Error('Not implemented') }, {
    response: { 200: NoticesModel.get_muted_checks_notices_muted_checks_getResponse200 },
    detail: {
      tags: ['Notices'],
      summary: 'Get Muted Checks',
      description:
        '**Access:** Admin role required.\n\nGet the muted config and stream check rows, newest first.',
      operationId: 'get_muted_checks_notices_muted_checks_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/notices/hidden', () => { throw new Error('Not implemented') }, {
    response: { 200: NoticesModel.unhide_all_notices_notices_hidden_deleteResponse200 },
    detail: {
      tags: ['Notices'],
      summary: 'Unhide All Notices',
      description:
        '**Access:** Admin role required.\n\nShow every acknowledged and muted notice and check row again.',
      operationId: 'unhide_all_notices_notices_hidden_delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/notices/:notice_id/acknowledge', ({ params }) => { throw new Error('Not implemented') }, {
    params: NoticesModel.acknowledge_notice_notices__notice_id__acknowledge_postParams,
    response: {
      200: NoticesModel.acknowledge_notice_notices__notice_id__acknowledge_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Notices'],
      summary: 'Acknowledge Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice until it happens again.\n\nConfig and stream check rows and the update notice never repeat, so they\ncan only be muted.',
      operationId: 'acknowledge_notice_notices__notice_id__acknowledge_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/notices/:notice_id/mute', ({ params }) => { throw new Error('Not implemented') }, {
    params: NoticesModel.mute_notice_notices__notice_id__mute_postParams,
    response: {
      200: NoticesModel.mute_notice_notices__notice_id__mute_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Notices'],
      summary: 'Mute Notice',
      description:
        '**Access:** Admin role required.\n\nHide a notice or a config or stream check row for good.',
      operationId: 'mute_notice_notices__notice_id__mute_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/notices/:notice_id/hidden', ({ params }) => { throw new Error('Not implemented') }, {
    params: NoticesModel.unhide_notice_notices__notice_id__hidden_deleteParams,
    response: {
      200: NoticesModel.unhide_notice_notices__notice_id__hidden_deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Notices'],
      summary: 'Unhide Notice',
      description:
        '**Access:** Admin role required.\n\nShow an acknowledged or muted notice or check row again.',
      operationId: 'unhide_notice_notices__notice_id__hidden_delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
