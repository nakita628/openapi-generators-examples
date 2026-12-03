import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CapabilitySchema,
  TagSchema,
  LimitExceededExceptionSchema,
  CreateStackSetOutputSchema,
  NameAlreadyExistsExceptionSchema,
  CreatedButModifiedExceptionSchema,
  ParameterKeySchema,
  ParameterValueSchema,
} from '../components'

export const actionCreateStackSetHandler = new Hono()
  .get(
    '/#Action=CreateStackSet',
    describeRoute({
      operationId: 'GET_CreateStackSet',
      description: 'Creates a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateStackSetOutputSchema) } },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(NameAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: { 'text/xml': { schema: resolver(CreatedButModifiedExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackSetName: v.string(),
        Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackId: v.optional(v.string()),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    ParameterKey: v.intersect([
                      ParameterKeySchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          "The key associated with the parameter. If you don't specify a key and value for a particular parameter, CloudFormation uses the default value that's specified in your template.",
                        ),
                      ),
                    ]),
                    ParameterValue: v.intersect([
                      ParameterValueSchema,
                      v.pipe(
                        v.any(),
                        v.description('The input value associated with the parameter.'),
                      ),
                    ]),
                    UsePreviousValue: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'During a stack update, use the existing parameter value that the stack is using for a given parameter key. If you specify <code>true</code>, do not specify a parameter value.',
                        ),
                      ),
                    ]),
                    ResolvedValue: v.intersect([
                      ParameterValueSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'Read-only. The value that corresponds to a SSM parameter key. This field is returned only for <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#aws-ssm-parameter-types"> SSM</a> parameter types in the template.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description('The Parameter data type.'),
              ),
            ),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        AdministrationRoleARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        ),
        ExecutionRoleName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z_0-9+=,.@-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        ),
        PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
        AutoDeployment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                    ),
                  ),
                ]),
                RetainStacksOnAccountRemoval: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
            ),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        ManagedExecution: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Active: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
            ),
          ),
        ),
        Action: v.literal('CreateStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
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
  .post(
    '/#Action=CreateStackSet',
    describeRoute({
      operationId: 'POST_CreateStackSet',
      description: 'Creates a stack set.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateStackSetOutputSchema) } },
        },
        '480': {
          description: 'NameAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(NameAlreadyExistsExceptionSchema) } },
        },
        '481': {
          description: 'CreatedButModifiedException',
          content: { 'text/xml': { schema: resolver(CreatedButModifiedExceptionSchema) } },
        },
        '482': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateStackSet'), Version: v.literal('2010-05-15') }),
    ),
    validator(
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
