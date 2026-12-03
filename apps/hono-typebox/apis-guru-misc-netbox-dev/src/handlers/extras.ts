import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
} from '../components'

export const extrasHandler = new Hono()
  .get(
    '/extras/config-contexts/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        is_active: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        region_id: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        site_group: Type.Optional(Type.String()),
        site_group_id: Type.Optional(Type.String()),
        site_id: Type.Optional(Type.String()),
        site: Type.Optional(Type.String()),
        location_id: Type.Optional(Type.String()),
        location: Type.Optional(Type.String()),
        device_type_id: Type.Optional(Type.String()),
        role_id: Type.Optional(Type.String()),
        role: Type.Optional(Type.String()),
        platform_id: Type.Optional(Type.String()),
        platform: Type.Optional(Type.String()),
        cluster_type_id: Type.Optional(Type.String()),
        cluster_type: Type.Optional(Type.String()),
        cluster_group_id: Type.Optional(Type.String()),
        cluster_group: Type.Optional(Type.String()),
        cluster_id: Type.Optional(Type.String()),
        tenant_group_id: Type.Optional(Type.String()),
        tenant_group: Type.Optional(Type.String()),
        tenant_id: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        tag_id: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        region_id__n: Type.Optional(Type.String()),
        region__n: Type.Optional(Type.String()),
        site_group__n: Type.Optional(Type.String()),
        site_group_id__n: Type.Optional(Type.String()),
        site_id__n: Type.Optional(Type.String()),
        site__n: Type.Optional(Type.String()),
        location_id__n: Type.Optional(Type.String()),
        location__n: Type.Optional(Type.String()),
        device_type_id__n: Type.Optional(Type.String()),
        role_id__n: Type.Optional(Type.String()),
        role__n: Type.Optional(Type.String()),
        platform_id__n: Type.Optional(Type.String()),
        platform__n: Type.Optional(Type.String()),
        cluster_type_id__n: Type.Optional(Type.String()),
        cluster_type__n: Type.Optional(Type.String()),
        cluster_group_id__n: Type.Optional(Type.String()),
        cluster_group__n: Type.Optional(Type.String()),
        cluster_id__n: Type.Optional(Type.String()),
        tenant_group_id__n: Type.Optional(Type.String()),
        tenant_group__n: Type.Optional(Type.String()),
        tenant_id__n: Type.Optional(Type.String()),
        tenant__n: Type.Optional(Type.String()),
        tag_id__n: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/config-contexts/', tbValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/config-contexts/', tbValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/config-contexts/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/config-contexts/', tbValidator('json', WritableConfigContextSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/config-contexts/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/config-contexts/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/config-contexts/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/config-contexts/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableConfigContextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/content-types/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        app_label: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/content-types/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-fields/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        content_types: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        group_name: Type.Optional(Type.String()),
        required: Type.Optional(Type.String()),
        search_weight: Type.Optional(Type.String()),
        filter_logic: Type.Optional(Type.String()),
        ui_visibility: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        content_types__n: Type.Optional(Type.String()),
        content_types__ic: Type.Optional(Type.String()),
        content_types__nic: Type.Optional(Type.String()),
        content_types__iew: Type.Optional(Type.String()),
        content_types__niew: Type.Optional(Type.String()),
        content_types__isw: Type.Optional(Type.String()),
        content_types__nisw: Type.Optional(Type.String()),
        content_types__ie: Type.Optional(Type.String()),
        content_types__nie: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        group_name__n: Type.Optional(Type.String()),
        group_name__ic: Type.Optional(Type.String()),
        group_name__nic: Type.Optional(Type.String()),
        group_name__iew: Type.Optional(Type.String()),
        group_name__niew: Type.Optional(Type.String()),
        group_name__isw: Type.Optional(Type.String()),
        group_name__nisw: Type.Optional(Type.String()),
        group_name__ie: Type.Optional(Type.String()),
        group_name__nie: Type.Optional(Type.String()),
        group_name__empty: Type.Optional(Type.String()),
        search_weight__n: Type.Optional(Type.String()),
        search_weight__lte: Type.Optional(Type.String()),
        search_weight__lt: Type.Optional(Type.String()),
        search_weight__gte: Type.Optional(Type.String()),
        search_weight__gt: Type.Optional(Type.String()),
        filter_logic__n: Type.Optional(Type.String()),
        ui_visibility__n: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        type__n: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        content_type_id__lte: Type.Optional(Type.String()),
        content_type_id__lt: Type.Optional(Type.String()),
        content_type_id__gte: Type.Optional(Type.String()),
        content_type_id__gt: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/custom-fields/', tbValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/custom-fields/', tbValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/custom-fields/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/custom-fields/', tbValidator('json', WritableCustomFieldSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/custom-fields/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/custom-fields/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-fields/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableCustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        content_types: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.String()),
        link_text: Type.Optional(Type.String()),
        link_url: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        group_name: Type.Optional(Type.String()),
        new_window: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        content_types__n: Type.Optional(Type.String()),
        content_types__ic: Type.Optional(Type.String()),
        content_types__nic: Type.Optional(Type.String()),
        content_types__iew: Type.Optional(Type.String()),
        content_types__niew: Type.Optional(Type.String()),
        content_types__isw: Type.Optional(Type.String()),
        content_types__nisw: Type.Optional(Type.String()),
        content_types__ie: Type.Optional(Type.String()),
        content_types__nie: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        link_text__n: Type.Optional(Type.String()),
        link_text__ic: Type.Optional(Type.String()),
        link_text__nic: Type.Optional(Type.String()),
        link_text__iew: Type.Optional(Type.String()),
        link_text__niew: Type.Optional(Type.String()),
        link_text__isw: Type.Optional(Type.String()),
        link_text__nisw: Type.Optional(Type.String()),
        link_text__ie: Type.Optional(Type.String()),
        link_text__nie: Type.Optional(Type.String()),
        link_url__n: Type.Optional(Type.String()),
        link_url__ic: Type.Optional(Type.String()),
        link_url__nic: Type.Optional(Type.String()),
        link_url__iew: Type.Optional(Type.String()),
        link_url__niew: Type.Optional(Type.String()),
        link_url__isw: Type.Optional(Type.String()),
        link_url__nisw: Type.Optional(Type.String()),
        link_url__ie: Type.Optional(Type.String()),
        link_url__nie: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        group_name__n: Type.Optional(Type.String()),
        group_name__ic: Type.Optional(Type.String()),
        group_name__nic: Type.Optional(Type.String()),
        group_name__iew: Type.Optional(Type.String()),
        group_name__niew: Type.Optional(Type.String()),
        group_name__isw: Type.Optional(Type.String()),
        group_name__nisw: Type.Optional(Type.String()),
        group_name__ie: Type.Optional(Type.String()),
        group_name__nie: Type.Optional(Type.String()),
        group_name__empty: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        content_type_id__lte: Type.Optional(Type.String()),
        content_type_id__lt: Type.Optional(Type.String()),
        content_type_id__gte: Type.Optional(Type.String()),
        content_type_id__gt: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/custom-links/', tbValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/custom-links/', tbValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/custom-links/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/custom-links/', tbValidator('json', CustomLinkSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/custom-links/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/custom-links/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-links/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        content_types: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        content_types__n: Type.Optional(Type.String()),
        content_types__ic: Type.Optional(Type.String()),
        content_types__nic: Type.Optional(Type.String()),
        content_types__iew: Type.Optional(Type.String()),
        content_types__niew: Type.Optional(Type.String()),
        content_types__isw: Type.Optional(Type.String()),
        content_types__nisw: Type.Optional(Type.String()),
        content_types__ie: Type.Optional(Type.String()),
        content_types__nie: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        content_type_id__lte: Type.Optional(Type.String()),
        content_type_id__lt: Type.Optional(Type.String()),
        content_type_id__gte: Type.Optional(Type.String()),
        content_type_id__gt: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/export-templates/', tbValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/export-templates/', tbValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/export-templates/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/export-templates/', tbValidator('json', ExportTemplateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/export-templates/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/export-templates/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/export-templates/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ExportTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        object_id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        object_id__n: Type.Optional(Type.String()),
        object_id__lte: Type.Optional(Type.String()),
        object_id__lt: Type.Optional(Type.String()),
        object_id__gte: Type.Optional(Type.String()),
        object_id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        content_type__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/image-attachments/', tbValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/image-attachments/', tbValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/image-attachments/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/image-attachments/', tbValidator('json', ImageAttachmentSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/image-attachments/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/image-attachments/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/image-attachments/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/image-attachments/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ImageAttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/job-results/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        interval: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        obj_type: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        created__before: Type.Optional(Type.String()),
        created__after: Type.Optional(Type.String()),
        scheduled: Type.Optional(Type.String()),
        scheduled__before: Type.Optional(Type.String()),
        scheduled__after: Type.Optional(Type.String()),
        started: Type.Optional(Type.String()),
        started__before: Type.Optional(Type.String()),
        started__after: Type.Optional(Type.String()),
        completed: Type.Optional(Type.String()),
        completed__before: Type.Optional(Type.String()),
        completed__after: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        interval__n: Type.Optional(Type.String()),
        interval__lte: Type.Optional(Type.String()),
        interval__lt: Type.Optional(Type.String()),
        interval__gte: Type.Optional(Type.String()),
        interval__gt: Type.Optional(Type.String()),
        status__n: Type.Optional(Type.String()),
        user__n: Type.Optional(Type.String()),
        obj_type__n: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/job-results/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/journal-entries/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        assigned_object_type_id: Type.Optional(Type.String()),
        assigned_object_id: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        kind: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        tag: Type.Optional(Type.String()),
        assigned_object_type: Type.Optional(Type.String()),
        created_by_id: Type.Optional(Type.String()),
        created_by: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        assigned_object_type_id__n: Type.Optional(Type.String()),
        assigned_object_id__n: Type.Optional(Type.String()),
        assigned_object_id__lte: Type.Optional(Type.String()),
        assigned_object_id__lt: Type.Optional(Type.String()),
        assigned_object_id__gte: Type.Optional(Type.String()),
        assigned_object_id__gt: Type.Optional(Type.String()),
        kind__n: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        tag__n: Type.Optional(Type.String()),
        assigned_object_type__n: Type.Optional(Type.String()),
        created_by_id__n: Type.Optional(Type.String()),
        created_by__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/journal-entries/', tbValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/journal-entries/', tbValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/journal-entries/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/journal-entries/', tbValidator('json', WritableJournalEntrySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/journal-entries/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/journal-entries/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/journal-entries/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WritableJournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/object-changes/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        user_name: Type.Optional(Type.String()),
        request_id: Type.Optional(Type.String()),
        action: Type.Optional(Type.String()),
        changed_object_type_id: Type.Optional(Type.String()),
        changed_object_id: Type.Optional(Type.String()),
        object_repr: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        time: Type.Optional(Type.String()),
        changed_object_type: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        user__n: Type.Optional(Type.String()),
        user_name__n: Type.Optional(Type.String()),
        user_name__ic: Type.Optional(Type.String()),
        user_name__nic: Type.Optional(Type.String()),
        user_name__iew: Type.Optional(Type.String()),
        user_name__niew: Type.Optional(Type.String()),
        user_name__isw: Type.Optional(Type.String()),
        user_name__nisw: Type.Optional(Type.String()),
        user_name__ie: Type.Optional(Type.String()),
        user_name__nie: Type.Optional(Type.String()),
        user_name__empty: Type.Optional(Type.String()),
        action__n: Type.Optional(Type.String()),
        changed_object_type_id__n: Type.Optional(Type.String()),
        changed_object_id__n: Type.Optional(Type.String()),
        changed_object_id__lte: Type.Optional(Type.String()),
        changed_object_id__lt: Type.Optional(Type.String()),
        changed_object_id__gte: Type.Optional(Type.String()),
        changed_object_id__gt: Type.Optional(Type.String()),
        object_repr__n: Type.Optional(Type.String()),
        object_repr__ic: Type.Optional(Type.String()),
        object_repr__nic: Type.Optional(Type.String()),
        object_repr__iew: Type.Optional(Type.String()),
        object_repr__niew: Type.Optional(Type.String()),
        object_repr__isw: Type.Optional(Type.String()),
        object_repr__nisw: Type.Optional(Type.String()),
        object_repr__ie: Type.Optional(Type.String()),
        object_repr__nie: Type.Optional(Type.String()),
        object_repr__empty: Type.Optional(Type.String()),
        changed_object_type__n: Type.Optional(Type.String()),
        user_id__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/object-changes/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extras/reports/', (c) => { throw new Error('Not implemented') })
  .get('/extras/reports/:id/', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/extras/reports/:id/run/',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/saved-filters/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        content_types: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.String()),
        shared: Type.Optional(Type.String()),
        weight: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        usable: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        content_types__n: Type.Optional(Type.String()),
        content_types__ic: Type.Optional(Type.String()),
        content_types__nic: Type.Optional(Type.String()),
        content_types__iew: Type.Optional(Type.String()),
        content_types__niew: Type.Optional(Type.String()),
        content_types__isw: Type.Optional(Type.String()),
        content_types__nisw: Type.Optional(Type.String()),
        content_types__ie: Type.Optional(Type.String()),
        content_types__nie: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        weight__n: Type.Optional(Type.String()),
        weight__lte: Type.Optional(Type.String()),
        weight__lt: Type.Optional(Type.String()),
        weight__gte: Type.Optional(Type.String()),
        weight__gt: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        content_type_id__lte: Type.Optional(Type.String()),
        content_type_id__lt: Type.Optional(Type.String()),
        content_type_id__gte: Type.Optional(Type.String()),
        content_type_id__gt: Type.Optional(Type.String()),
        user_id__n: Type.Optional(Type.String()),
        user__n: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/saved-filters/', tbValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/saved-filters/', tbValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/saved-filters/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/saved-filters/', tbValidator('json', SavedFilterSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/saved-filters/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/saved-filters/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/saved-filters/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SavedFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extras/scripts/', (c) => { throw new Error('Not implemented') })
  .get('/extras/scripts/:id/', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/tags/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
        color: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        created: Type.Optional(Type.String()),
        last_updated: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        content_type: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        slug__n: Type.Optional(Type.String()),
        slug__ic: Type.Optional(Type.String()),
        slug__nic: Type.Optional(Type.String()),
        slug__iew: Type.Optional(Type.String()),
        slug__niew: Type.Optional(Type.String()),
        slug__isw: Type.Optional(Type.String()),
        slug__nisw: Type.Optional(Type.String()),
        slug__ie: Type.Optional(Type.String()),
        slug__nie: Type.Optional(Type.String()),
        slug__empty: Type.Optional(Type.String()),
        color__n: Type.Optional(Type.String()),
        color__ic: Type.Optional(Type.String()),
        color__nic: Type.Optional(Type.String()),
        color__iew: Type.Optional(Type.String()),
        color__niew: Type.Optional(Type.String()),
        color__isw: Type.Optional(Type.String()),
        color__nisw: Type.Optional(Type.String()),
        color__ie: Type.Optional(Type.String()),
        color__nie: Type.Optional(Type.String()),
        color__empty: Type.Optional(Type.String()),
        description__n: Type.Optional(Type.String()),
        description__ic: Type.Optional(Type.String()),
        description__nic: Type.Optional(Type.String()),
        description__iew: Type.Optional(Type.String()),
        description__niew: Type.Optional(Type.String()),
        description__isw: Type.Optional(Type.String()),
        description__nisw: Type.Optional(Type.String()),
        description__ie: Type.Optional(Type.String()),
        description__nie: Type.Optional(Type.String()),
        description__empty: Type.Optional(Type.String()),
        created__n: Type.Optional(Type.String()),
        created__lte: Type.Optional(Type.String()),
        created__lt: Type.Optional(Type.String()),
        created__gte: Type.Optional(Type.String()),
        created__gt: Type.Optional(Type.String()),
        last_updated__n: Type.Optional(Type.String()),
        last_updated__lte: Type.Optional(Type.String()),
        last_updated__lt: Type.Optional(Type.String()),
        last_updated__gte: Type.Optional(Type.String()),
        last_updated__gt: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/tags/', tbValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/tags/', tbValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/tags/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/tags/', tbValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/tags/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/tags/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/tags/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/tags/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type_create: Type.Optional(Type.String()),
        type_update: Type.Optional(Type.String()),
        type_delete: Type.Optional(Type.String()),
        payload_url: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.String()),
        http_method: Type.Optional(Type.String()),
        http_content_type: Type.Optional(Type.String()),
        secret: Type.Optional(Type.String()),
        ssl_verification: Type.Optional(Type.String()),
        ca_file_path: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
        content_type_id: Type.Optional(Type.String()),
        content_types: Type.Optional(Type.String()),
        id__n: Type.Optional(Type.String()),
        id__lte: Type.Optional(Type.String()),
        id__lt: Type.Optional(Type.String()),
        id__gte: Type.Optional(Type.String()),
        id__gt: Type.Optional(Type.String()),
        name__n: Type.Optional(Type.String()),
        name__ic: Type.Optional(Type.String()),
        name__nic: Type.Optional(Type.String()),
        name__iew: Type.Optional(Type.String()),
        name__niew: Type.Optional(Type.String()),
        name__isw: Type.Optional(Type.String()),
        name__nisw: Type.Optional(Type.String()),
        name__ie: Type.Optional(Type.String()),
        name__nie: Type.Optional(Type.String()),
        name__empty: Type.Optional(Type.String()),
        payload_url__n: Type.Optional(Type.String()),
        payload_url__ic: Type.Optional(Type.String()),
        payload_url__nic: Type.Optional(Type.String()),
        payload_url__iew: Type.Optional(Type.String()),
        payload_url__niew: Type.Optional(Type.String()),
        payload_url__isw: Type.Optional(Type.String()),
        payload_url__nisw: Type.Optional(Type.String()),
        payload_url__ie: Type.Optional(Type.String()),
        payload_url__nie: Type.Optional(Type.String()),
        payload_url__empty: Type.Optional(Type.String()),
        http_method__n: Type.Optional(Type.String()),
        http_content_type__n: Type.Optional(Type.String()),
        http_content_type__ic: Type.Optional(Type.String()),
        http_content_type__nic: Type.Optional(Type.String()),
        http_content_type__iew: Type.Optional(Type.String()),
        http_content_type__niew: Type.Optional(Type.String()),
        http_content_type__isw: Type.Optional(Type.String()),
        http_content_type__nisw: Type.Optional(Type.String()),
        http_content_type__ie: Type.Optional(Type.String()),
        http_content_type__nie: Type.Optional(Type.String()),
        http_content_type__empty: Type.Optional(Type.String()),
        secret__n: Type.Optional(Type.String()),
        secret__ic: Type.Optional(Type.String()),
        secret__nic: Type.Optional(Type.String()),
        secret__iew: Type.Optional(Type.String()),
        secret__niew: Type.Optional(Type.String()),
        secret__isw: Type.Optional(Type.String()),
        secret__nisw: Type.Optional(Type.String()),
        secret__ie: Type.Optional(Type.String()),
        secret__nie: Type.Optional(Type.String()),
        secret__empty: Type.Optional(Type.String()),
        ca_file_path__n: Type.Optional(Type.String()),
        ca_file_path__ic: Type.Optional(Type.String()),
        ca_file_path__nic: Type.Optional(Type.String()),
        ca_file_path__iew: Type.Optional(Type.String()),
        ca_file_path__niew: Type.Optional(Type.String()),
        ca_file_path__isw: Type.Optional(Type.String()),
        ca_file_path__nisw: Type.Optional(Type.String()),
        ca_file_path__ie: Type.Optional(Type.String()),
        ca_file_path__nie: Type.Optional(Type.String()),
        ca_file_path__empty: Type.Optional(Type.String()),
        content_type_id__n: Type.Optional(Type.String()),
        content_type_id__lte: Type.Optional(Type.String()),
        content_type_id__lt: Type.Optional(Type.String()),
        content_type_id__gte: Type.Optional(Type.String()),
        content_type_id__gt: Type.Optional(Type.String()),
        content_types__n: Type.Optional(Type.String()),
        content_types__ic: Type.Optional(Type.String()),
        content_types__nic: Type.Optional(Type.String()),
        content_types__iew: Type.Optional(Type.String()),
        content_types__niew: Type.Optional(Type.String()),
        content_types__isw: Type.Optional(Type.String()),
        content_types__nisw: Type.Optional(Type.String()),
        content_types__ie: Type.Optional(Type.String()),
        content_types__nie: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/extras/webhooks/', tbValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .post('/extras/webhooks/', tbValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .delete('/extras/webhooks/', (c) => { throw new Error('Not implemented') })
  .patch('/extras/webhooks/', tbValidator('json', WebhookSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extras/webhooks/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/webhooks/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/webhooks/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
