import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddVirtualFolderDtoSchema,
  MediaPathDtoSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
} from '../components'

export const libraryHandler = new Hono()
  .post(
    '/Library/Media/Updated',
    tbValidator(
      'json',
      Type.Array(MediaUpdateInfoDtoSchema, { description: 'A list of updated media paths.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    tbValidator(
      'query',
      Type.Object({
        isHidden: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    tbValidator(
      'query',
      Type.Object({
        tmdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The tmdbId.' }), Type.Null()]),
        ),
        imdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The imdbId.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    tbValidator(
      'query',
      Type.Object({
        tmdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The tmdbId.' }), Type.Null()]),
        ),
        imdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The imdbId.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .get('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/Series/Added',
    tbValidator(
      'query',
      Type.Object({
        tvdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The tvdbId.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    tbValidator(
      'query',
      Type.Object({
        tvdbId: Type.Optional(
          Type.Union([Type.String({ description: 'The tvdbId.' }), Type.Null()]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/VirtualFolders', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/VirtualFolders',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'The name of the virtual folder.' }),
            Type.Null(),
          ]),
        ),
        collectionType: Type.Optional(
          Type.Union([Type.String({ description: 'The type of the collection.' }), Type.Null()]),
        ),
        paths: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'The paths of the virtual folder.' }),
            Type.Null(),
          ]),
        ),
        refreshLibrary: Type.Optional(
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
    tbValidator('json', AddVirtualFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the folder.' }), Type.Null()]),
        ),
        refreshLibrary: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/LibraryOptions',
    tbValidator('json', UpdateLibraryOptionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Name',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({ description: 'The name of the virtual folder.' }),
            Type.Null(),
          ]),
        ),
        newName: Type.Optional(
          Type.Union([Type.String({ description: 'The new name.' }), Type.Null()]),
        ),
        refreshLibrary: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    tbValidator(
      'query',
      Type.Object({
        refreshLibrary: Type.Optional(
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
    tbValidator('json', MediaPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the library.' }), Type.Null()]),
        ),
        path: Type.Optional(
          Type.Union([Type.String({ description: 'The path to remove.' }), Type.Null()]),
        ),
        refreshLibrary: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the library.' }), Type.Null()]),
        ),
      }),
    ),
    tbValidator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
