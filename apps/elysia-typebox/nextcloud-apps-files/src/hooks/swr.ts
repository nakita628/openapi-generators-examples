import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetIndexPhpAppsFilesApiV1ThumbnailXYFileKey(
  params: Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>>
  >[0],
) {
  return [
    'index.php',
    '/index.php/apps/files/api/v1/thumbnail/{x}/{y}/{file}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetIndexPhpAppsFilesApiV1ThumbnailXYFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsFilesApiV1ThumbnailXYFileKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.files.api.v1
          .thumbnail(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsFilesApiV1ThumbnailXYFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsFilesApiV1ThumbnailXYFileKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['index.php']['apps']['files']['api']['v1']['thumbnail']>
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.files.api.v1
          .thumbnail(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsFilesApiV1DirectEditingKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing'] as const
}

export function useGetOcsV2PhpAppsFilesApiV1DirectEditing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1DirectEditingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1.directEditing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsFilesApiV1DirectEditing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1DirectEditingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1.directEditing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/{editorId}/{creatorId}',
    params,
    params2,
  ] as const
}

export function useGetOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing
          .templates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
    >
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['templates']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.directEditing
          .templates(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing/open', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1DirectEditingOpen<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1DirectEditingOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['open']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files.api.v1.directEditing.open.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/directEditing/create', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1DirectEditingCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1DirectEditingCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['directEditing']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.files.api.v1.directEditing.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsFilesApiV1TemplatesKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates'] as const
}

export function useGetOcsV2PhpAppsFilesApiV1Templates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1TemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsFilesApiV1Templates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1TemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates/fields/{fileId}', params] as const
}

export function useGetOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates
          .fields(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['fields']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates
          .fields(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1TemplatesCreateKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates/create', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1TemplatesCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1TemplatesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.create.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1TemplatesPathKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/templates/path', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1TemplatesPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1TemplatesPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['templates']['path']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.templates.path.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1Transferownership<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1TransferownershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.transferownership.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1TransferownershipIdKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership/{id}', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1TransferownershipId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1TransferownershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
          .transferownership(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/transferownership/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsFilesApiV1TransferownershipId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsFilesApiV1TransferownershipIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['transferownership']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
          .transferownership(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/openlocaleditor', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1Openlocaleditor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.openlocaleditor.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/openlocaleditor/{token}', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1OpenlocaleditorToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
          >['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['openlocaleditor']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1
          .openlocaleditor(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsFilesApiV1FolderTreeKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/folder-tree', keyArgs] as const
}

export function useGetOcsV2PhpAppsFilesApiV1FolderTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1FolderTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1['folder-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsFilesApiV1FolderTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsFilesApiV1FolderTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['folder-tree']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.files.api.v1['folder-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1ConvertKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/convert', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1Convert<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1ConvertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['convert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.convert.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsFilesApiV1OpenedKey() {
  return ['ocs', '/ocs/v2.php/apps/files/api/v1/opened', 'POST'] as const
}

export function usePostOcsV2PhpAppsFilesApiV1Opened<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsFilesApiV1OpenedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['files']['api']['v1']['opened']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.files.api.v1.opened.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
