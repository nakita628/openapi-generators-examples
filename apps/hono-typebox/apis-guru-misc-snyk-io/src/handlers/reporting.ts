import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const reportingHandler = new Hono()
  .post(
    '/reporting/counts/issues',
    tbValidator(
      'query',
      Type.Object({
        from: Type.String(),
        to: Type.String(),
        groupBy: Type.Optional(
          Type.Union([
            Type.Literal('severity'),
            Type.Literal('fixable'),
            Type.Literal('project,[severity|fixable]'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              fixable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              patched: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Type.Optional(
                Type.Object(
                  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                  { description: 'The priority score ranging between 0-1000' },
                ),
              ),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                fixable: false,
                ignored: false,
                isPatchable: false,
                isPinnable: false,
                isUpgradable: false,
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                ],
                orgs: [],
                patched: false,
                priorityScore: { max: 1000, min: 0 },
                projects: [],
                severity: ['critical', 'high', 'medium', 'low'],
                types: ['vuln', 'license', 'configuration'],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/issues/latest',
    tbValidator(
      'query',
      Type.Object({
        groupBy: Type.Optional(
          Type.Union([
            Type.Literal('severity'),
            Type.Literal('fixable'),
            Type.Literal('project,[severity|fixable]'),
          ]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              fixable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              ignored: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isPatchable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              patched: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Type.Optional(
                Type.Object(
                  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                  { description: 'The priority score ranging between 0-1000' },
                ),
              ),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                fixable: false,
                ignored: false,
                isPatchable: false,
                isPinnable: false,
                isUpgradable: false,
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                ],
                orgs: [],
                patched: false,
                priorityScore: { max: 1000, min: 0 },
                projects: [],
                severity: ['critical', 'high', 'medium', 'low'],
                types: ['vuln', 'license', 'configuration'],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects',
    tbValidator('query', Type.Object({ from: Type.String(), to: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                ],
                orgs: [],
                projects: [],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/projects/latest',
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter the results by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                ],
                orgs: [],
                projects: [],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/counts/tests',
    tbValidator(
      'query',
      Type.Object({
        from: Type.String(),
        to: Type.String(),
        groupBy: Type.Optional(
          Type.Union([Type.Literal('isPrivate'), Type.Literal('issuesPrevented')]),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              isPrivate: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include tests which were conducted against private projects, if set to `false` only include tests which were conducted against public projects',
                }),
              ),
              issuesPrevented: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include tests which prevented issues from being introduced, if set to `false` only include tests which did not prevent issues from being introduced',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            { filters: { isPrivate: false, issuesPrevented: false, orgs: [], projects: [] } },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/',
    tbValidator(
      'query',
      Type.Object({
        from: Type.String(),
        to: Type.String(),
        page: Type.Optional(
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
        perPage: Type.Optional(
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
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('severity'),
            Type.Literal('issueTitle'),
            Type.Literal('projectName'),
            Type.Literal('isFixed'),
            Type.Literal('isPatched'),
            Type.Literal('isIgnored'),
            Type.Literal('introducedDate'),
            Type.Literal('isUpgradable'),
            Type.Literal('isPatchable'),
            Type.Literal('priorityScore'),
          ]),
        ),
        order: Type.Optional(Type.String()),
        groupBy: Type.Optional(Type.Literal('issue')),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              exploitMaturity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Type.Optional(
                Type.String({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Type.Optional(
                Type.Any({ description: 'The list of issue IDs to filter issues by' }),
              ),
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              patched: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Type.Optional(
                Type.Object(
                  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                  { description: 'The priority score ranging between 0-1000' },
                ),
              ),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                exploitMaturity: ['mature', 'proof-of-concept', 'no-known-exploit', 'no-data'],
                fixable: false,
                identifier: '',
                ignored: false,
                isFixed: false,
                isPatchable: false,
                isPinnable: false,
                isUpgradable: false,
                issues: [],
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                  'arm',
                ],
                orgs: [],
                patched: false,
                priorityScore: { max: 1000, min: 0 },
                projects: [],
                severity: ['critical', 'high', 'medium', 'low'],
                types: ['vuln', 'license', 'configuration'],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reporting/issues/latest',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        perPage: Type.Optional(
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
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('severity'),
            Type.Literal('issueTitle'),
            Type.Literal('projectName'),
            Type.Literal('isFixed'),
            Type.Literal('isPatched'),
            Type.Literal('isIgnored'),
            Type.Literal('introducedDate'),
            Type.Literal('isUpgradable'),
            Type.Literal('isPatchable'),
            Type.Literal('priorityScore'),
          ]),
        ),
        order: Type.Optional(Type.String()),
        groupBy: Type.Optional(Type.Literal('issue')),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Optional(
            Type.Object({
              exploitMaturity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The exploit maturity levels of issues to filter the results by',
                }),
              ),
              fixable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixable, if set to `false`, only include issues which are not fixable. An issue is fixable if it is either upgradable, patchable or pinnable. Also see isUpgradable, isPatchable and isPinnable filters.',
                }),
              ),
              identifier: Type.Optional(
                Type.String({
                  description: 'Search term to filter issue name by, or an exact CVE or CWE',
                }),
              ),
              ignored: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are ignored, if set to `false`, only include issues which are not ignored',
                }),
              ),
              isFixed: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are fixed, if set to `false`, only include issues which are not fixed',
                }),
              ),
              isPatchable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patchable, if set to `false`, only include issues which are not patchable',
                }),
              ),
              isPinnable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are pinnable, if set to `false`, only include issues which are not pinnable',
                }),
              ),
              isUpgradable: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are upgradable, if set to `false`, only include issues which are not upgradable',
                }),
              ),
              issues: Type.Optional(
                Type.Any({ description: 'The list of issue IDs to filter issues by' }),
              ),
              languages: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of languages to filter the results by',
                }),
              ),
              orgs: Type.Any({ description: 'The list of org IDs to filter the results by' }),
              patched: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, only include issues which are patched, if set to `false`, only include issues which are not patched',
                }),
              ),
              priorityScore: Type.Optional(
                Type.Object(
                  { max: Type.Optional(Type.Number()), min: Type.Optional(Type.Number()) },
                  { description: 'The priority score ranging between 0-1000' },
                ),
              ),
              projects: Type.Optional(
                Type.Any({
                  description:
                    'The list of project IDs to filter issues by, max projects allowed is 1000',
                }),
              ),
              severity: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The severity levels of issues to filter the results by',
                }),
              ),
              types: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'The type of issues to filter the results by',
                }),
              ),
            }),
          ),
        },
        {
          examples: [
            {
              filters: {
                exploitMaturity: ['mature', 'proof-of-concept', 'no-known-exploit', 'no-data'],
                fixable: false,
                identifier: '',
                ignored: false,
                isFixed: false,
                isPatchable: false,
                isPinnable: false,
                isUpgradable: false,
                issues: [],
                languages: [
                  'node',
                  'javascript',
                  'ruby',
                  'java',
                  'scala',
                  'python',
                  'golang',
                  'php',
                  'dotnet',
                  'swift-objective-c',
                  'elixir',
                  'docker',
                  'linux',
                  'dockerfile',
                  'terraform',
                  'kubernetes',
                  'helm',
                  'cloudformation',
                  'arm',
                ],
                orgs: [],
                patched: false,
                priorityScore: { max: 1000, min: 0 },
                projects: [],
                severity: ['critical', 'high', 'medium', 'low'],
                types: ['vuln', 'license', 'configuration'],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
