import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const draftRegistrationsHandler = new Hono()
  .get('/draft_registrations/', (c) => { throw new Error('Not implemented') })
  .post(
    '/draft_registrations/',
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                category: v.pipe(
                  v.string(),
                  v.description('The category of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                current_user_permissions: v.pipe(
                  v.array(v.string()),
                  v.description('The current users permission level for the Draft Registration.'),
                  v.metadata({ readOnly: true }),
                ),
                datetime_initiated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                datetime_updated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                has_project: v.pipe(
                  v.boolean(),
                  v.description(
                    'This indicates whether a Draft Registration was branched from a project.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_license: v.partial(
                  v.object({
                    copyright_holders: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('A copyright holders for the license.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      v.description('A list of names of copyright holders for the license.'),
                      v.metadata({ readOnly: false }),
                    ),
                    year: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The year the copyright was made.'),
                      v.metadata({ readOnly: false }),
                    ),
                  }),
                ),
                registration_metadata: v.pipe(
                  v.object({}),
                  v.description('This is a legacy format for `registration_responses`.'),
                  v.metadata({ readOnly: false }),
                ),
                registration_responses: v.pipe(
                  v.object({}),
                  v.description(
                    'A dictionary of question IDs and responses from the registration schema.',
                  ),
                  v.metadata({ readOnly: false }),
                ),
                tags: v.pipe(
                  v.array(v.string()),
                  v.description('The searchable tags of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the Draft Registration.'),
                  v.metadata({ readOnly: false }),
                ),
              }),
            ),
            v.description('The properties of the Draft Registration entity.'),
            v.metadata({ readOnly: false }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.object({
              html: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("A link to the draft registration's page on the OSF."),
                v.metadata({ readOnly: true }),
              ),
            }),
            v.description('URLs to alternative representations of the draft registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                branched_from: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that this draft registration was created from.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                initiator: v.pipe(
                  v.string(),
                  v.description('A link to the user who initiated the draft registration.'),
                  v.metadata({ readOnly: true }),
                ),
                registration_schema: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the detailed registration schema that this draft conforms to.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type identifier of the draft registration entity (`draft_registrations`).',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/',
    sValidator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/draft_registrations/:draft_id/',
    sValidator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/draft_registrations/:draft_id/',
    sValidator('param', v.object({ draft_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {
                  registration_responses: { summary: 'Test Value' },
                  title: 'test title change',
                },
                id: '626ffc1ad90ebe0011fc7601',
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', v.object({ draft_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  bibliographic: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not the contributor will be included in citations for the node. The default value is true.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  index: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The position of this contributor in the list of project contributors and in project citations.',
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  permission: v.pipe(
                    v.picklist(['read', 'write', 'admin']),
                    v.description(
                      "The permission level of the contributor. The default value is 'write'.",
                    ),
                    v.metadata({ readOnly: false }),
                  ),
                  unregistered_contributor: v.pipe(
                    v.string(),
                    v.description(
                      'The assigned name of the contributor if the contributor has not yet claimed their account.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('The properties of the contributor entity.'),
              v.metadata({ readOnly: false }),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          links: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  self: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('A link to the the canonical API endpoint for the contributor.'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
              v.description('URLs to alternative representations of the contributor entity.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          relationships: v.pipe(
            v.object({
              node: v.pipe(
                v.string(),
                v.description(
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                ),
                v.metadata({ readOnly: true }),
              ),
              user: v.pipe(
                v.string(),
                v.description(
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                ),
                v.metadata({ readOnly: false }),
              ),
            }),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            ),
            v.metadata({ readOnly: false }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the contributor entity (`contributors`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
          examples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/:user_id/',
    sValidator('param', v.object({ draft_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    sValidator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    sValidator('param', v.object({ draft_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
