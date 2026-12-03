import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        fromDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        toDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/recent',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/year',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/inside',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        bbox: v.string(),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/near',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        featurePoint: v.string(),
        distance: v.string(),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name'),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/notOfficial/search',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/official/search',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/search',
    sValidator(
      'query',
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        featureClass: v.optional(v.string(), '*'),
        featureCategory: v.optional(v.string(), '*'),
        featureType: v.optional(v.string(), '*'),
        sortBy: v.optional(
          v.picklist(['relevance', 'name', 'featureType', 'decisionDate']),
          'relevance',
        ),
        outputSRS: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(3857),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.picklist(['summary', 'detail']), 'summary'),
        itemsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/:nameId.:outputFormat',
    sValidator(
      'param',
      v.object({
        nameId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv', 'html']), 'json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
