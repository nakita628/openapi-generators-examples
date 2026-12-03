import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  StringSchema,
  RequestOutputItemSchema,
  AdBreakSchema,
  ClipRangeSchema,
  TransitionSchema,
  UpdateProgramTransitionSchema,
} from '../components'

export const channelHandler = new Hono()
  .get(
    '/channel/:ChannelName',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channel/:ChannelName',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/:ChannelName',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
        PlaybackMode: v.pipe(
          v.picklist(['LOOP', 'LINEAR']),
          v.description(
            '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            ),
          ),
        ),
        Tier: v.optional(
          v.pipe(v.picklist(['BASIC', 'STANDARD']), v.description('The tier of the channel.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:ChannelName/program/:ProgramName',
    sValidator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channel/:ChannelName/program/:ProgramName',
    sValidator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                UpdateProgramTransitionSchema,
                v.pipe(v.any(), v.description('Program transition configuration.')),
              ]),
            }),
          ),
          v.description('Schedule configuration parameters.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/:ChannelName/program/:ProgramName',
    sValidator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        LiveSourceName: v.optional(
          v.pipe(v.string(), v.description('The name of the LiveSource for this Program.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                TransitionSchema,
                v.pipe(v.any(), v.description('Program transition configurations.')),
              ]),
            }),
          ),
          v.description(
            'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          ),
        ),
        SourceLocationName: v.pipe(v.string(), v.description('The name of the source location.')),
        VodSourceName: v.optional(
          v.pipe(v.string(), v.description("The name that's used to refer to a VOD source.")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName/program/:ProgramName',
    sValidator('param', v.object({ ChannelName: v.string(), ProgramName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:ChannelName/policy',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channel/:ChannelName/policy',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Policy: v.pipe(
          v.string(),
          v.description('Adds an IAM role that determines the permissions of your channel.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channel/:ChannelName/policy',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/:ChannelName/schedule',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          durationMinutes: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channel/:ChannelName/start',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channel/:ChannelName/stop',
    sValidator('param', v.object({ ChannelName: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
