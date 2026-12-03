import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getIndexPhpSettingsAdminLogDownloadQueryKey() {
  return ['index.php', '/index.php/settings/admin/log/download'] as const
}

export function getIndexPhpSettingsAdminLogDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['index.php']['settings']['admin']['log']['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpSettingsAdminLogDownloadQueryKey>
  >({
    queryKey: getIndexPhpSettingsAdminLogDownloadQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].settings.admin.log.download.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectIndexPhpSettingsAdminLogDownload<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexPhpSettingsAdminLogDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['index.php']['settings']['admin']['log']['download']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpSettingsAdminLogDownloadQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostOcsV2PhpSettingsApiDeclarativeValueMutationKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/value', 'POST'] as const
}

export function getPostOcsV2PhpSettingsApiDeclarativeValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpSettingsApiDeclarativeValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].settings.api.declarative.value.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostOcsV2PhpSettingsApiDeclarativeValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcsV2PhpSettingsApiDeclarativeValueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveMutationKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/value-sensitive', 'POST'] as const
}

export function getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].settings.api.declarative[
        'value-sensitive'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOcsV2PhpSettingsApiDeclarativeValueSensitive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOcsV2PhpSettingsApiDeclarativeFormsQueryKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/forms'] as const
}

export function getOcsV2PhpSettingsApiDeclarativeFormsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpSettingsApiDeclarativeFormsQueryKey>
  >({
    queryKey: getOcsV2PhpSettingsApiDeclarativeFormsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].settings.api.declarative.forms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOcsV2PhpSettingsApiDeclarativeForms<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpSettingsApiDeclarativeFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpSettingsApiDeclarativeFormsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}
