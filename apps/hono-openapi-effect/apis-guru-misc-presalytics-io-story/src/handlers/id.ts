import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddNewCollaboratorRequestSchema,
  CreateSessionRequestSchema,
  EventSchema,
  ManageEventSchema,
  MessageSchema,
  ModifyInactiveCollaboratorSchema,
  SessionSchema,
  StorySchema,
  StoryCollaboratorSchema,
  AcceptedResponse,
  BadrequestResponse,
  ForbiddenResponse,
  GoneResponse,
  NotfoundResponse,
  StoryResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
  UnsupportedMediaTypeResponse,
} from '../components'

export const idHandler = new Hono()
  .get(
    '/:id',
    describeRoute({
      description: 'Returns story metadata, inlcuding json object with story outline',
      operationId: 'story_id_get',
      responses: {
        '200': StoryResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Get by Id',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_relationships: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_outline: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          refresh_cache: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id',
    describeRoute({
      description: 'Update story metadata, including story outline',
      operationId: 'story_id_put',
      responses: {
        '200': StoryResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Modify',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_outline: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StorySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id',
    describeRoute({
      description: 'Remove a story and dependant data.',
      operationId: 'story_id_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Delete by Id',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/analytics',
    describeRoute({
      description: 'returns an html document containing session and event metrics for the story',
      operationId: 'story_id_analytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'html document with reveal.js presenation of story',
                  }),
                ),
              ),
            },
          },
          description: 'An html document containing session analytics for the story',
        },
        '400': BadrequestResponse,
        '401': {
          content: {
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'html document with a link to the login page',
                  }),
                ),
              ),
            },
          },
          description: 'An html document containing a login button',
        },
        '404': NotfoundResponse,
      },
      summary: 'Story: View Analytics',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators',
    describeRoute({
      description: 'Gets a list users that can read or edit this story',
      operationId: 'story_id_collaborators_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StoryCollaboratorSchema))),
            },
          },
          description: 'List of collaborators on the story',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: List',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/collaborators',
    describeRoute({
      description: 'Add a colloborator to this story',
      operationId: 'story_id_collaborators_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoryCollaboratorSchema)),
            },
          },
          description: 'Collaborator data',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: Add New User',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AddNewCollaboratorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/authorize/:story_collaborator_userid/:permissiontype',
    describeRoute({
      description:
        'Check whether user have certain types of permissions.  Use http status codes to understand if permission is granted - 204 = Granted, 403 = Forbidden',
      operationId: 'story_id_collaborators_userid_permissiontype_get',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Permissions: Story Authorization for a User',
      tags: ['Permissions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          story_collaborator_userid: Schema.String.check(Schema.isUUID()),
          permissiontype: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/collaborators/inactive',
    describeRoute({
      description: 'Edit story permissions for inactive users.  Requires admin rights.',
      operationId: 'story_id_collaborators_inactive_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoryCollaboratorSchema)),
            },
          },
          description: 'Collaborator data',
        },
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: Edit Inactive User Permission',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifyInactiveCollaboratorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/:story_collaborator_userid',
    describeRoute({
      description:
        'Data to help you understand the access rights of a particular collaborator on this story',
      operationId: 'story_id_collaborators_userid_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoryCollaboratorSchema)),
            },
          },
          description: 'Collaborator data',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: Access Permissions',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          story_collaborator_userid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/collaborators/:story_collaborator_userid',
    describeRoute({
      description: "Modify a user's access right to this story (e.g., grant edit permissions)",
      operationId: 'story_id_collaborators_userid_put',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoryCollaboratorSchema)),
            },
          },
          description: 'Collaborator data',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: Edit Access Rights',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          story_collaborator_userid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoryCollaboratorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/collaborators/:story_collaborator_userid',
    describeRoute({
      description: 'Remove a collaborator from this story',
      operationId: 'story_id_collaborators_userid_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story Collaborators: Remove User',
      tags: ['Story Collaborators'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          story_collaborator_userid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/events',
    describeRoute({
      description: 'Get a list of Events available to users of this story',
      operationId: 'story_id_events_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventSchema))),
            },
          },
          description: 'An Array of events',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Events: List Events',
      tags: ['Events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/events',
    describeRoute({
      description: "Add a message to the Story's conversation",
      operationId: 'story_id_events_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'A repsonse to the requested action',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Events: Manage Events',
      tags: ['Events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ManageEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/file',
    describeRoute({
      description: 'Upload a file to an existing story',
      operationId: 'story_id_file_post',
      responses: {
        '200': StoryResponse,
        '415': UnsupportedMediaTypeResponse,
        '422': UnprocessableEntityResponse,
      },
      summary: 'Story: Upload a File To Existing Story',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replace_existing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          obsolete_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_outline: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ),
          ),
        }).annotate({
          description: 'A pptx or xlsx object from which to start creation of a story',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/file/:ooxml_automation_id',
    describeRoute({
      description: 'Redtreives updated story as open office xml file (e.g., .pptx, .docx, .xlsx)',
      operationId: 'story_id_file_ooxmlautomationid_get',
      responses: {
        '200': {
          content: {
            'application/vnd.openxmlformats-officedocument.presentationml.presentation': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'The latest versiono of the story, in its orginal file format',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Download Updated File',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ooxml_automation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/file/:ooxml_automation_id',
    describeRoute({
      description: 'Deletes a subdcoument of this story (e.g., .pptx, .docx, .xlsx)',
      operationId: 'story_id_file_ooxmlautomationid_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Delete Subdocument',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ooxml_automation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/messages',
    describeRoute({
      description: 'Get a list of messages that have been send in this story',
      operationId: 'story_id_messages_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSchema))),
            },
          },
          description: 'An Array of conversation messages',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Conversation: List Conversation Messages',
      tags: ['Conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/messages',
    describeRoute({
      description: "Add a message to the Story's conversation",
      operationId: 'story_id_messages_post',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Conversation: Send a Message',
      tags: ['Conversation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/outline',
    describeRoute({
      description: "Returns Story's outline",
      operationId: 'story_id_outline_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Stringified Story outline',
        },
        '202': AcceptedResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
        '410': GoneResponse,
      },
      summary: 'Story: Get Story Outline',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/outline',
    describeRoute({
      description: 'Update a story outline.',
      operationId: 'story_id_outline_post',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Post Story Outline',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/public/',
    describeRoute({
      description:
        'returns an html document containing a reveal.js epresentation of the story, if the story if set to is_public = True',
      operationId: 'story_id_public',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'html document with reveal.js presenation of story',
                  }),
                ),
              ),
            },
          },
          description: 'An html document containing a reveal.js represenation of the story',
        },
        '302': { description: 'Not Found redirect' },
        '400': BadrequestResponse,
      },
      summary: 'Story: Public Link to Story Reveal.js Document',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/reveal',
    describeRoute({
      description: 'returns an html document containing a reveal.js epresentation of the story',
      operationId: 'story_id_reveal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'html document with reveal.js presenation of story',
                  }),
                ),
              ),
            },
          },
          description: 'An html document containing a reveal.js represenation of the story',
        },
        '400': BadrequestResponse,
        '401': {
          content: {
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    description: 'html document with a link to the login page',
                  }),
                ),
              ),
            },
          },
          description: 'An html document containing a login button',
        },
        '404': NotfoundResponse,
      },
      summary: 'Story: Get Story at Reveal.js Document',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/sessions',
    describeRoute({
      description: 'Get a list of sessions asscoaited with this story',
      operationId: 'story_id_sessions_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SessionSchema))),
            },
          },
          description: 'An array of session objects',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: List Story Sessions',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_relationships: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/sessions',
    describeRoute({
      description: 'Create a new session',
      operationId: 'story_id_session_post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SessionSchema)) },
          },
          description: 'A new session object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Create a Session',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/status',
    describeRoute({
      description:
        'Returns code indicating whether story has active running background and is healthy (e.g., the latest outline is valid)',
      operationId: 'story_id_status_get',
      responses: {
        '200': AcceptedResponse,
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Get Story Status',
      tags: ['Story'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
