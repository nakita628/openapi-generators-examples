import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssignmentSubmissionSchema,
  FlatErrorResponseSchema,
  ResourceCollaboratorSchema,
  ResourceCollaboratorCreationSchema,
  ScoreCommentSchema,
  ScoreCommentCreationSchema,
  ScoreCommentUpdateSchema,
  ScoreCreationSchema,
  ScoreDetailsSchema,
  ScoreForkSchema,
  ScoreModificationSchema,
  ScoreRevisionSchema,
  ScoreRevisionCreationSchema,
  ScoreTrackSchema,
  ScoreTrackCreationSchema,
  ScoreTrackUpdateSchema,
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

export const scoresHandler = new Hono()
  .post(
    '/scores',
    describeRoute({
      description:
        "Use this API method to **create a new music score in the current User account**. You will need a MusicXML 3 (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI (`audio/midi`), Guitar Pro (GP3, GP4, GP5, GPX, GP), PowerTab, TuxGuitar, or MuseScore file to create the new Flat document.\n\nThis API call will automatically create the first revision of the document, the score can be modified by the using our web application or by uploading a new revision of this file (`POST /v2/scores/{score}/revisions/{revision}`).\n\nThe currently authenticated user will be granted owner of the file and will be able to add other collaborators (users and groups).\n\nIf no `collection` is specified, the API will create the score in the most appropriate collection. This can be the `root` collection or a different collection based on the user's settings or API authentication method.\nIf a `collection` is specified and this one has more public privacy settings than the score (e.g. `public` vs `private` for the score), the privacy settings of the created score will be adjusted to the collection ones.\nYou can check the adjusted privacy settings in the returned score `privacy`, and optionally adjust these settings if needed using `PUT /scores/{score}`.\n",
      operationId: 'createScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Bad score creation request',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Create a new score',
      tags: ['Score'],
    }),
    validator('json', toStandardSchemaV1(ScoreCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score',
    describeRoute({
      description:
        'Get the details of a score identified by the `score` parameter in the URL.\nThe currently authenticated user must have at least a read access to the document to use this API call.\n',
      operationId: 'getScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score details',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota and this document is out of the granted quota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: "Get a score's metadata",
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score',
    describeRoute({
      description:
        'This API method allows you to change the metadata of a score document (e.g. its `title` or `privacy`), all the properties are optional.\n\nTo edit the file itself, create a new revision using the appropriate method (`POST /v2/scores/{score}/revisions/{revision}`).\n\nWhen editing the `title`, `subtitle`, `composer`, `lyricist`, `arranger` or `licenseText`, the metadatas will be instantly be updated, and a real-time action will be pushed to update the document lazily.\nThis pending document modification will be automatically be saved as a new version by either a connected client or our internal versioning service.\n',
      operationId: 'editScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score details',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: "Edit a score's metadata",
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator('json', toStandardSchemaV1(ScoreModificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score',
    describeRoute({
      description:
        "This method can be used by the owner/admin (`aclAdmin` rights) of a score as well as regular collaborators.\n\nWhen called by an owner/admin, it will schedule the deletion of the score, its revisions, and complete history.\nThe score won't be accessible anymore after calling this method and the user's quota will directly be updated.\n\nWhen called by a regular collaborator (`aclRead` / `aclWrite`), the score will be unshared (i.e. removed from the account & own collections).\n",
      operationId: 'deleteScore',
      responses: {
        '204': { description: 'The score has been removed' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Delete a score',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators',
    describeRoute({
      description:
        'This API call will list the different collaborators of a score and their rights on the document. The returned list will at least contain the owner of the document.\n\nCollaborators can be a single user (the object `user` will be populated) or a group (the object `group` will be populated).\n',
      operationId: 'getScoreCollaborators',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ResourceCollaboratorSchema))),
            },
          },
          description: 'List of collaborators',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.readonly', 'scores'] }],
      summary: 'List the collaborators',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/collaborators',
    describeRoute({
      description:
        'Share a score with a single user or a group. This API call allows to add, invite and update the collaborators of a resource.\n- To add an existing Flat user to the resource, specify its unique identifier in the `user` property.\n- To invite an external user to the resource, specify its email in the `userEmail` property.\n- To add a Flat group to the resource, specify its unique identifier in the `group` property.\n- To update an existing collaborator, process the same request with different rights.\n',
      operationId: 'addScoreCollaborator',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceCollaboratorSchema)),
            },
          },
          description: 'The newly added collaborator metadata',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Add a new collaborator',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator('json', toStandardSchemaV1(ResourceCollaboratorCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/collaborators/:collaborator',
    describeRoute({
      description: 'Get the information about a collaborator (User or Group).\n',
      operationId: 'getScoreCollaborator',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceCollaboratorSchema)),
            },
          },
          description: 'Collaborator information',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or collaborator not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.readonly'] }],
      summary: 'Get a collaborator',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), collaborator: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/collaborators/:collaborator',
    describeRoute({
      description: 'Remove the specified collaborator from the score\n',
      operationId: 'removeScoreCollaborator',
      responses: {
        '204': { description: 'The collaborator has been removed' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or collaborator not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Delete a collaborator',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), collaborator: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/comments',
    describeRoute({
      description:
        'This method lists the different comments added on a music score (documents and inline) sorted by their post dates.',
      operationId: 'getScoreComments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreCommentSchema))),
            },
          },
          description: 'The comments of the score',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.readonly', 'scores.social', 'scores'] }],
      summary: 'List comments',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sharingKey: Type.Optional(Type.String()),
          type: Type.Optional(Type.Union([Type.Literal('document'), Type.Literal('inline')])),
          sort: Type.Optional(Type.Literal('date')),
          direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/comments',
    describeRoute({
      description:
        "Post a document or a contextualized comment on a document.\n\nPlease note that this method includes an anti-spam system for public scores. We don't guarantee that your comments will be accepted and displayed to end-user. Comments are be blocked by returning a `403` HTTP error and hidden from other users when the `spam` property is `true`.\n",
      operationId: 'postScoreComment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreCommentSchema)) },
          },
          description: 'The new comment',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description:
            'Not granted to access to this score, to post a comment, or your API call triggered our spam filter.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.social', 'scores'] }],
      summary: 'Post a new comment',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ScoreCommentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment',
    describeRoute({
      operationId: 'updateScoreComment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreCommentSchema)) },
          },
          description: 'The edited comment',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score or not the original comment creator',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.social', 'scores'] }],
      summary: 'Update an existing comment',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), comment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ScoreCommentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment',
    describeRoute({
      operationId: 'deleteScoreComment',
      responses: {
        '204': { description: 'The comment has been deleted' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score or not the original comment creator',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or comment not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.social', 'scores'] }],
      summary: 'Delete a comment',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), comment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/comments/:comment/resolved',
    describeRoute({
      operationId: 'markScoreCommentResolved',
      responses: {
        '204': { description: 'The comment has been marked as resolved' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to mark this comment as resolved',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or comment not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.social', 'scores'] }],
      summary: 'Mark the comment as resolved',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), comment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/comments/:comment/resolved',
    describeRoute({
      operationId: 'markScoreCommentUnresolved',
      responses: {
        '204': { description: 'The comment has been unmarked as resolved' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to unmark this comment as resolved',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or comment not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores.social', 'scores'] }],
      summary: 'Mark the comment as unresolved',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), comment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/fork',
    describeRoute({
      description:
        'This API call will make a copy of the last revision of the specified score and create a new score. The copy of the score will have a privacy set to `private`.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, the inline and contextualized comments will be accessible in the child document.\n',
      operationId: 'forkScore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreDetailsSchema)) },
          },
          description: 'Score details',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Fork a score',
      tags: ['Score', 'Class'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ScoreForkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions',
    describeRoute({
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to list all of them, sorted by last modification.\n\nDepending the plan of the account, this list can be trunked to the few last revisions.\n',
      operationId: 'getScoreRevisions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreRevisionSchema))),
            },
          },
          description: 'List of revisions',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'List the revisions',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/revisions',
    describeRoute({
      description: 'Update a score by uploading a new revision for this one.\n',
      operationId: 'createScoreRevision',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreRevisionSchema)) },
          },
          description: 'The new created revision metadata',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to modify this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Create a new revision',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator('json', toStandardSchemaV1(ScoreRevisionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision',
    describeRoute({
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to get a specific\nrevision metadata.\n',
      operationId: 'getScoreRevision',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreRevisionSchema)) },
          },
          description: 'Revision metadata',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'Get a score revision',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), revision: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/revisions/:revision/:format',
    describeRoute({
      description:
        'Retrieve the file corresponding to a score revision (the following formats are available): Flat JSON/Adagio JSON `json`, MusicXML\n`mxl`/`xml`, MP3 `mp3`, WAV `wav`, MIDI `midi`, a tumbnail of the first page `thumbnail.png` or auto sync points `synchronizationPoints`.\n',
      operationId: 'getScoreRevisionData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/vnd.recordare.musicxml': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/vnd.recordare.musicxml+xml': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'audio/midi': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'audio/mp3': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'audio/wav': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Revision data',
        },
        '402': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Account overquota',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or associated file not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'Get a score revision data',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          score: Type.String(),
          revision: Type.String(),
          format: Type.Union([
            Type.Literal('json'),
            Type.Literal('mxl'),
            Type.Literal('xml'),
            Type.Literal('mp3'),
            Type.Literal('wav'),
            Type.Literal('midi'),
            Type.Literal('thumbnail.png'),
            Type.Literal('synchronizationPoints'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sharingKey: Type.Optional(Type.String()),
          parts: Type.Optional(Type.String()),
          onlyCached: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          url: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/submissions',
    describeRoute({
      description:
        'This API call will list the different assignments submissions where the score is attached. This method can be used by anyone that are part of the organization and have at least read access to the document.\n',
      operationId: 'getScoreSubmissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssignmentSubmissionSchema))),
            },
          },
          description: 'List of submissions',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'List submissions related to the score',
      tags: ['Score', 'Class'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks',
    describeRoute({
      operationId: 'listScoreTracks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScoreTrackSchema))),
            },
          },
          description: 'List of tracks',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'List the audio or video tracks linked to a score',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sharingKey: Type.Optional(Type.String()),
          assignment: Type.Optional(Type.String()),
          listAutoTrack: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/tracks',
    describeRoute({
      description:
        'Use this method to add new track to the score. This track can then be played on flat.io or in an embedded score.\nThis API method support medias hosted on SoundCloud, YouTube and Vimeo.\n',
      operationId: 'addScoreTrack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreTrackSchema)) },
          },
          description: 'Created track',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Add a new video or audio track to the score',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    validator('json', toStandardSchemaV1(ScoreTrackCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scores/:score/tracks/:track',
    describeRoute({
      operationId: 'getScoreTrack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreTrackSchema)) },
          },
          description: 'Track details',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or Track not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores', 'scores.readonly'] }],
      summary: 'Retrieve the details of an audio or video track linked to a score',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), track: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sharingKey: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scores/:score/tracks/:track',
    describeRoute({
      operationId: 'updateScoreTrack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScoreTrackSchema)) },
          },
          description: 'Updated track',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or Track not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Update an audio or video track linked to a score',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), track: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ScoreTrackUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scores/:score/tracks/:track',
    describeRoute({
      operationId: 'deleteScoreTrack',
      responses: {
        '204': { description: 'Track removed' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to access to this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score or Track not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Remove an audio or video track linked to the score',
      tags: ['Score'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ score: Type.String(), track: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scores/:score/untrash',
    describeRoute({
      description:
        'This method will remove the score from the `trash` collection and from the deletion queue, and add it back to the original collections.\n',
      operationId: 'untrashScore',
      responses: {
        '204': { description: 'The score has been untrashed' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Not granted to manage this score',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Score not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlatErrorResponseSchema)) },
          },
          description: 'Error',
        },
      },
      security: [{ OAuth2: ['scores'] }],
      summary: 'Untrash a score',
      tags: ['Score'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ score: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
