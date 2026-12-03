import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonNameSchema,
  CommonStoredScriptSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
  DeleteScript200Response,
  GetScript200Response,
  PutScript200Response,
  ScriptsPainlessExecute200Response,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    describeRoute({
      operationId: 'get_script.0',
      description: 'Returns a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/get-stored-script/',
      },
      responses: { '200': GetScript200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    describeRoute({
      operationId: 'put_script.1',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(v.object({ script: CommonStoredScriptSchema }), v.description('The document')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    describeRoute({
      operationId: 'put_script.0',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(v.object({ script: CommonStoredScriptSchema }), v.description('The document')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    describeRoute({
      operationId: 'delete_script.0',
      description: 'Deletes a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/delete-script/',
      },
      responses: { '200': DeleteScript200Response },
    }),
    validator('param', v.object({ id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    describeRoute({
      operationId: 'put_script.3',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', v.object({ context: CommonNameSchema, id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(v.object({ script: CommonStoredScriptSchema }), v.description('The document')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    describeRoute({
      operationId: 'put_script.2',
      description: 'Creates or updates a script.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/create-stored-script/',
      },
      responses: { '200': PutScript200Response },
    }),
    validator('param', v.object({ context: CommonNameSchema, id: CommonIdSchema })),
    validator(
      'query',
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        context: v.optional(v.string()),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(v.object({ script: CommonStoredScriptSchema }), v.description('The document')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    describeRoute({
      operationId: 'scripts_painless_execute.0',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/exec-script/',
      },
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
      'query',
      v.object({
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            context: v.pipe(
              v.string(),
              v.description('The context that the script should run in.'),
            ),
            context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema,
            script: CommonInlineScriptSchema,
          }),
        ),
        v.description('The script to execute'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    describeRoute({
      operationId: 'scripts_painless_execute.1',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/script-apis/exec-script/',
      },
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
      'query',
      v.object({
        pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        human: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        error_trace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        source: v.optional(v.string()),
        filter_path: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            context: v.pipe(
              v.string(),
              v.description('The context that the script should run in.'),
            ),
            context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema,
            script: CommonInlineScriptSchema,
          }),
        ),
        v.description('The script to execute'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
