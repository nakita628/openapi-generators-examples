import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCheckAccountHolderKey() {
  return ['checkAccountHolder'] as const
}

export function getCloseAccountKey() {
  return ['closeAccount'] as const
}

export function getCloseAccountHolderKey() {
  return ['closeAccountHolder'] as const
}

export function getCloseStoresKey() {
  return ['closeStores'] as const
}

export function getCreateAccountKey() {
  return ['createAccount'] as const
}

export function getCreateAccountHolderKey() {
  return ['createAccountHolder'] as const
}

export function getDeleteBankAccountsKey() {
  return ['deleteBankAccounts'] as const
}

export function getDeleteLegalArrangementsKey() {
  return ['deleteLegalArrangements'] as const
}

export function getDeletePayoutMethodsKey() {
  return ['deletePayoutMethods'] as const
}

export function getDeleteShareholdersKey() {
  return ['deleteShareholders'] as const
}

export function getDeleteSignatoriesKey() {
  return ['deleteSignatories'] as const
}

export function getGetAccountHolderKey() {
  return ['getAccountHolder'] as const
}

export function getGetTaxFormKey() {
  return ['getTaxForm'] as const
}

export function getGetUploadedDocumentsKey() {
  return ['getUploadedDocuments'] as const
}

export function getSuspendAccountHolderKey() {
  return ['suspendAccountHolder'] as const
}

export function getUnSuspendAccountHolderKey() {
  return ['unSuspendAccountHolder'] as const
}

export function getUpdateAccountKey() {
  return ['updateAccount'] as const
}

export function getUpdateAccountHolderKey() {
  return ['updateAccountHolder'] as const
}

export function getUpdateAccountHolderStateKey() {
  return ['updateAccountHolderState'] as const
}

export function getUploadDocumentKey() {
  return ['uploadDocument'] as const
}

export function getPostCheckAccountHolderMutationKey() {
  return ['checkAccountHolder', '/checkAccountHolder', 'POST'] as const
}

export function getPostCheckAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checkAccountHolder.post>[0]
      options?: Parameters<typeof client.checkAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.checkAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.checkAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.checkAccountHolder.post>[0]
            options?: Parameters<typeof client.checkAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCheckAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCloseAccountMutationKey() {
  return ['closeAccount', '/closeAccount', 'POST'] as const
}

export function getPostCloseAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.closeAccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.closeAccount.post>[0]
      options?: Parameters<typeof client.closeAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCloseAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.closeAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCloseAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.closeAccount.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.closeAccount.post>[0]
            options?: Parameters<typeof client.closeAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCloseAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCloseAccountHolderMutationKey() {
  return ['closeAccountHolder', '/closeAccountHolder', 'POST'] as const
}

export function getPostCloseAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.closeAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.closeAccountHolder.post>[0]
      options?: Parameters<typeof client.closeAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCloseAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.closeAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCloseAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.closeAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.closeAccountHolder.post>[0]
            options?: Parameters<typeof client.closeAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCloseAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCloseStoresMutationKey() {
  return ['closeStores', '/closeStores', 'POST'] as const
}

export function getPostCloseStoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.closeStores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.closeStores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.closeStores.post>[0]
      options?: Parameters<typeof client.closeStores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCloseStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.closeStores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCloseStores<
  TError = Exclude<Awaited<ReturnType<typeof client.closeStores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.closeStores.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.closeStores.post>[0]
            options?: Parameters<typeof client.closeStores.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCloseStoresMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateAccountMutationKey() {
  return ['createAccount', '/createAccount', 'POST'] as const
}

export function getPostCreateAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createAccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createAccount.post>[0]
      options?: Parameters<typeof client.createAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createAccount.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.createAccount.post>[0]
            options?: Parameters<typeof client.createAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCreateAccountHolderMutationKey() {
  return ['createAccountHolder', '/createAccountHolder', 'POST'] as const
}

export function getPostCreateAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createAccountHolder.post>[0]
      options?: Parameters<typeof client.createAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.createAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.createAccountHolder.post>[0]
            options?: Parameters<typeof client.createAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreateAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteBankAccountsMutationKey() {
  return ['deleteBankAccounts', '/deleteBankAccounts', 'POST'] as const
}

export function getPostDeleteBankAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteBankAccounts.post>[0]
      options?: Parameters<typeof client.deleteBankAccounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteBankAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteBankAccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteBankAccounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteBankAccounts.post>[0]
            options?: Parameters<typeof client.deleteBankAccounts.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteBankAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteLegalArrangementsMutationKey() {
  return ['deleteLegalArrangements', '/deleteLegalArrangements', 'POST'] as const
}

export function getPostDeleteLegalArrangementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteLegalArrangements.post>[0]
      options?: Parameters<typeof client.deleteLegalArrangements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteLegalArrangementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteLegalArrangements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteLegalArrangements<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteLegalArrangements.post>[0]
            options?: Parameters<typeof client.deleteLegalArrangements.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteLegalArrangementsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeletePayoutMethodsMutationKey() {
  return ['deletePayoutMethods', '/deletePayoutMethods', 'POST'] as const
}

export function getPostDeletePayoutMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deletePayoutMethods.post>[0]
      options?: Parameters<typeof client.deletePayoutMethods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeletePayoutMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deletePayoutMethods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeletePayoutMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deletePayoutMethods.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deletePayoutMethods.post>[0]
            options?: Parameters<typeof client.deletePayoutMethods.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeletePayoutMethodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteShareholdersMutationKey() {
  return ['deleteShareholders', '/deleteShareholders', 'POST'] as const
}

export function getPostDeleteShareholdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteShareholders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteShareholders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteShareholders.post>[0]
      options?: Parameters<typeof client.deleteShareholders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteShareholdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteShareholders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteShareholders<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteShareholders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteShareholders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteShareholders.post>[0]
            options?: Parameters<typeof client.deleteShareholders.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteShareholdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteSignatoriesMutationKey() {
  return ['deleteSignatories', '/deleteSignatories', 'POST'] as const
}

export function getPostDeleteSignatoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignatories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteSignatories.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteSignatories.post>[0]
      options?: Parameters<typeof client.deleteSignatories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteSignatoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteSignatories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteSignatories<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignatories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteSignatories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteSignatories.post>[0]
            options?: Parameters<typeof client.deleteSignatories.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteSignatoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetAccountHolderMutationKey() {
  return ['getAccountHolder', '/getAccountHolder', 'POST'] as const
}

export function getPostGetAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getAccountHolder.post>[0]
      options?: Parameters<typeof client.getAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.getAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getAccountHolder.post>[0]
            options?: Parameters<typeof client.getAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTaxFormMutationKey() {
  return ['getTaxForm', '/getTaxForm', 'POST'] as const
}

export function getPostGetTaxFormMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTaxForm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getTaxForm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getTaxForm.post>[0]
      options?: Parameters<typeof client.getTaxForm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTaxFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getTaxForm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTaxForm<
  TError = Exclude<Awaited<ReturnType<typeof client.getTaxForm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getTaxForm.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getTaxForm.post>[0]
            options?: Parameters<typeof client.getTaxForm.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetTaxFormMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetUploadedDocumentsMutationKey() {
  return ['getUploadedDocuments', '/getUploadedDocuments', 'POST'] as const
}

export function getPostGetUploadedDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getUploadedDocuments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getUploadedDocuments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getUploadedDocuments.post>[0]
      options?: Parameters<typeof client.getUploadedDocuments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetUploadedDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getUploadedDocuments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetUploadedDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.getUploadedDocuments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getUploadedDocuments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getUploadedDocuments.post>[0]
            options?: Parameters<typeof client.getUploadedDocuments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGetUploadedDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSuspendAccountHolderMutationKey() {
  return ['suspendAccountHolder', '/suspendAccountHolder', 'POST'] as const
}

export function getPostSuspendAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suspendAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suspendAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suspendAccountHolder.post>[0]
      options?: Parameters<typeof client.suspendAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuspendAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suspendAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSuspendAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.suspendAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.suspendAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.suspendAccountHolder.post>[0]
            options?: Parameters<typeof client.suspendAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSuspendAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnSuspendAccountHolderMutationKey() {
  return ['unSuspendAccountHolder', '/unSuspendAccountHolder', 'POST'] as const
}

export function getPostUnSuspendAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unSuspendAccountHolder.post>[0]
      options?: Parameters<typeof client.unSuspendAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnSuspendAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unSuspendAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnSuspendAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unSuspendAccountHolder.post>[0]
            options?: Parameters<typeof client.unSuspendAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUnSuspendAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateAccountMutationKey() {
  return ['updateAccount', '/updateAccount', 'POST'] as const
}

export function getPostUpdateAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateAccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateAccount.post>[0]
      options?: Parameters<typeof client.updateAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.updateAccount.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.updateAccount.post>[0]
            options?: Parameters<typeof client.updateAccount.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateAccountHolderMutationKey() {
  return ['updateAccountHolder', '/updateAccountHolder', 'POST'] as const
}

export function getPostUpdateAccountHolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateAccountHolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateAccountHolder.post>[0]
      options?: Parameters<typeof client.updateAccountHolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAccountHolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateAccountHolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateAccountHolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateAccountHolder.post>[0]
            options?: Parameters<typeof client.updateAccountHolder.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateAccountHolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateAccountHolderStateMutationKey() {
  return ['updateAccountHolderState', '/updateAccountHolderState', 'POST'] as const
}

export function getPostUpdateAccountHolderStateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolderState.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateAccountHolderState.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateAccountHolderState.post>[0]
      options?: Parameters<typeof client.updateAccountHolderState.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAccountHolderStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateAccountHolderState.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateAccountHolderState<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolderState.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateAccountHolderState.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateAccountHolderState.post>[0]
            options?: Parameters<typeof client.updateAccountHolderState.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUpdateAccountHolderStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadDocumentMutationKey() {
  return ['uploadDocument', '/uploadDocument', 'POST'] as const
}

export function getPostUploadDocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploadDocument.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uploadDocument.post>[0]
      options?: Parameters<typeof client.uploadDocument.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploadDocument.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uploadDocument.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.uploadDocument.post>[0]
            options?: Parameters<typeof client.uploadDocument.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadDocumentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
