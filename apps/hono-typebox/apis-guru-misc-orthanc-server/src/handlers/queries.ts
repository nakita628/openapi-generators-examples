import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const queriesHandler = new Hono()
  .get('/queries', (c) => { throw new Error('Not implemented') })
  .get('/queries/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/queries/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/answers',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.String()),
        short: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        simplify: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/:id/answers/:index/content',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        short: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        simplify: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-instances',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Query: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Associative array containing the filter on the values of the DICOM tags',
              },
            ),
          ),
          Timeout: Type.Optional(
            Type.Number({
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-series',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Query: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Associative array containing the filter on the values of the DICOM tags',
              },
            ),
          ),
          Timeout: Type.Optional(
            Type.Number({
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/query-studies',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Query: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Associative array containing the filter on the values of the DICOM tags',
              },
            ),
          ),
          Timeout: Type.Optional(
            Type.Number({
              description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/answers/:index/retrieve',
    tbValidator('param', Type.Object({ id: Type.String(), index: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Full: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Simplify: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          TargetAet: Type.Optional(
            Type.String({
              description:
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/queries/:id/level', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/queries/:id/modality', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queries/:id/query',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        short: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        simplify: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queries/:id/retrieve',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Full: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Simplify: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          TargetAet: Type.Optional(
            Type.String({
              description:
                'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
            }),
          ),
          Timeout: Type.Optional(
            Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
