import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resourcesHandler = new Hono()
  .get(
    '/resources/campaigns.json',
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id/media.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/campaigns/:id/syndicate.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages.json',
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/languages/:id.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media.json',
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        mediaTypes: z.string().exactOptional(),
        name: z.string().exactOptional(),
        collectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nameContains: z.string().exactOptional(),
        descriptionContains: z.string().exactOptional(),
        sourceUrl: z.string().exactOptional(),
        sourceUrlContains: z.string().exactOptional(),
        customThumbnailUrl: z.string().exactOptional(),
        customThumbnailUrlContains: z.string().exactOptional(),
        dateContentAuthored: z.iso.date().exactOptional(),
        dateContentUpdated: z.iso.date().exactOptional(),
        dateContentPublished: z.iso.date().exactOptional(),
        dateContentReviewed: z.iso.date().exactOptional(),
        dateSyndicationCaptured: z.iso.date().exactOptional(),
        dateSyndicationUpdated: z.iso.date().exactOptional(),
        contentAuthoredSinceDate: z.iso.date().exactOptional(),
        contentAuthoredBeforeDate: z.iso.date().exactOptional(),
        contentAuthoredInRange: z.string().exactOptional(),
        contentUpdatedSinceDate: z.iso.date().exactOptional(),
        contentUpdatedBeforeDate: z.iso.date().exactOptional(),
        contentUpdatedInRange: z.string().exactOptional(),
        contentPublishedSinceDate: z.iso.date().exactOptional(),
        contentPublishedBeforeDate: z.iso.date().exactOptional(),
        contentPublishedInRange: z.string().exactOptional(),
        contentReviewedSinceDate: z.iso.date().exactOptional(),
        contentReviewedBeforeDate: z.iso.date().exactOptional(),
        contentReviewedInRange: z.string().exactOptional(),
        syndicationCapturedSinceDate: z.iso.date().exactOptional(),
        syndicationCapturedBeforeDate: z.iso.date().exactOptional(),
        syndicationCapturedInRange: z.string().exactOptional(),
        syndicationUpdatedSinceDate: z.iso.date().exactOptional(),
        syndicationUpdatedBeforeDate: z.iso.date().exactOptional(),
        syndicationUpdatedInRange: z.string().exactOptional(),
        syndicationVisibleSinceDate: z.iso.date().exactOptional(),
        syndicationVisibleBeforeDate: z.iso.date().exactOptional(),
        syndicationVisibleInRange: z.iso.date().exactOptional(),
        languageId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        languageName: z.string().exactOptional(),
        languageIsoCode: z.string().exactOptional(),
        hash: z.string().exactOptional(),
        hashContains: z.string().exactOptional(),
        sourceId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        sourceName: z.string().exactOptional(),
        sourceNameContains: z.string().exactOptional(),
        sourceAcronym: z.string().exactOptional(),
        sourceAcronymContains: z.string().exactOptional(),
        tagIds: z.string().exactOptional(),
        restrictToSet: z.string().exactOptional(),
        createdBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/featured.json',
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/mostPopularMedia.:format',
    sValidator('param', z.object({ format: z.string() })),
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/searchResults.json',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/content',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ calledByBuild: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/embed.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        flavor: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        iframeName: z.string().exactOptional(),
        excludeJquery: z.stringbool().default(false).exactOptional(),
        excludeDiv: z.stringbool().default(false).exactOptional(),
        divId: z.string().exactOptional(),
        displayMethod: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/preview.jpg',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/relatedMedia.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/syndicate.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator(
      'query',
      z.object({
        cssClass: z.string().default('syndicate').exactOptional(),
        stripStyles: z.stringbool().default(false).exactOptional(),
        stripScripts: z.stringbool().default(false).exactOptional(),
        stripImages: z.stringbool().default(false).exactOptional(),
        stripBreaks: z.stringbool().default(false).exactOptional(),
        stripClasses: z.stringbool().default(false).exactOptional(),
        'font-size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        imageFloat: z.string().exactOptional(),
        imageMargin: z.string().exactOptional(),
        autoplay: z.stringbool().default(true).exactOptional(),
        rel: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/thumbnail.jpg',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/media/:id/youtubeMetaData.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/mediaTypes.:format',
    sValidator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources.json',
    sValidator(
      'query',
      z.object({
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/sources/:id/syndicate.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags.:format',
    sValidator('param', z.object({ format: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameContains: z.string().exactOptional(),
        mediaId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        typeId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        typeName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagLanguages.:format',
    sValidator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/tagTypes.:format',
    sValidator('param', z.object({ format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/media.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/related.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/tags/:id/syndicate.:format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), format: z.string() })),
    sValidator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/userMediaLists/:id.json',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ displayMethod: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
