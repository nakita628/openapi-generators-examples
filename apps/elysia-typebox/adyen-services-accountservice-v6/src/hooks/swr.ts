import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCheckAccountHolderKey() {
  return ['checkAccountHolder', '/checkAccountHolder', 'POST'] as const
}

export function usePostCheckAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.checkAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.checkAccountHolder.post>[0]
      options?: Parameters<typeof client.checkAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.checkAccountHolder.post>[0]
        options?: Parameters<typeof client.checkAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.checkAccountHolder.post>[0]
            options?: Parameters<typeof client.checkAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCloseAccountKey() {
  return ['closeAccount', '/closeAccount', 'POST'] as const
}

export function usePostCloseAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.closeAccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.closeAccount.post>[0]
      options?: Parameters<typeof client.closeAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCloseAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.closeAccount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.closeAccount.post>[0]
        options?: Parameters<typeof client.closeAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.closeAccount.post>[0]
            options?: Parameters<typeof client.closeAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.closeAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCloseAccountHolderKey() {
  return ['closeAccountHolder', '/closeAccountHolder', 'POST'] as const
}

export function usePostCloseAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.closeAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.closeAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.closeAccountHolder.post>[0]
      options?: Parameters<typeof client.closeAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCloseAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.closeAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.closeAccountHolder.post>[0]
        options?: Parameters<typeof client.closeAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.closeAccountHolder.post>[0]
            options?: Parameters<typeof client.closeAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.closeAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCloseStoresKey() {
  return ['closeStores', '/closeStores', 'POST'] as const
}

export function usePostCloseStores<
  TError = Exclude<Awaited<ReturnType<typeof client.closeStores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.closeStores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.closeStores.post>[0]
      options?: Parameters<typeof client.closeStores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCloseStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.closeStores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.closeStores.post>[0]
        options?: Parameters<typeof client.closeStores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.closeStores.post>[0]
            options?: Parameters<typeof client.closeStores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.closeStores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateAccountKey() {
  return ['createAccount', '/createAccount', 'POST'] as const
}

export function usePostCreateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createAccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createAccount.post>[0]
      options?: Parameters<typeof client.createAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createAccount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createAccount.post>[0]
        options?: Parameters<typeof client.createAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createAccount.post>[0]
            options?: Parameters<typeof client.createAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateAccountHolderKey() {
  return ['createAccountHolder', '/createAccountHolder', 'POST'] as const
}

export function usePostCreateAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.createAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createAccountHolder.post>[0]
      options?: Parameters<typeof client.createAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createAccountHolder.post>[0]
        options?: Parameters<typeof client.createAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createAccountHolder.post>[0]
            options?: Parameters<typeof client.createAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteBankAccountsKey() {
  return ['deleteBankAccounts', '/deleteBankAccounts', 'POST'] as const
}

export function usePostDeleteBankAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteBankAccounts.post>[0]
      options?: Parameters<typeof client.deleteBankAccounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteBankAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteBankAccounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteBankAccounts.post>[0]
        options?: Parameters<typeof client.deleteBankAccounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteBankAccounts.post>[0]
            options?: Parameters<typeof client.deleteBankAccounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteBankAccounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteLegalArrangementsKey() {
  return ['deleteLegalArrangements', '/deleteLegalArrangements', 'POST'] as const
}

export function usePostDeleteLegalArrangements<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteLegalArrangements.post>[0]
      options?: Parameters<typeof client.deleteLegalArrangements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteLegalArrangementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteLegalArrangements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteLegalArrangements.post>[0]
        options?: Parameters<typeof client.deleteLegalArrangements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteLegalArrangements.post>[0]
            options?: Parameters<typeof client.deleteLegalArrangements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteLegalArrangements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeletePayoutMethodsKey() {
  return ['deletePayoutMethods', '/deletePayoutMethods', 'POST'] as const
}

export function usePostDeletePayoutMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deletePayoutMethods.post>[0]
      options?: Parameters<typeof client.deletePayoutMethods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeletePayoutMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deletePayoutMethods.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deletePayoutMethods.post>[0]
        options?: Parameters<typeof client.deletePayoutMethods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deletePayoutMethods.post>[0]
            options?: Parameters<typeof client.deletePayoutMethods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deletePayoutMethods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteShareholdersKey() {
  return ['deleteShareholders', '/deleteShareholders', 'POST'] as const
}

export function usePostDeleteShareholders<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteShareholders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteShareholders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteShareholders.post>[0]
      options?: Parameters<typeof client.deleteShareholders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteShareholdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteShareholders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteShareholders.post>[0]
        options?: Parameters<typeof client.deleteShareholders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteShareholders.post>[0]
            options?: Parameters<typeof client.deleteShareholders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteShareholders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteSignatoriesKey() {
  return ['deleteSignatories', '/deleteSignatories', 'POST'] as const
}

export function usePostDeleteSignatories<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteSignatories.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteSignatories.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteSignatories.post>[0]
      options?: Parameters<typeof client.deleteSignatories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteSignatoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteSignatories.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteSignatories.post>[0]
        options?: Parameters<typeof client.deleteSignatories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteSignatories.post>[0]
            options?: Parameters<typeof client.deleteSignatories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteSignatories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetAccountHolderKey() {
  return ['getAccountHolder', '/getAccountHolder', 'POST'] as const
}

export function usePostGetAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.getAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getAccountHolder.post>[0]
      options?: Parameters<typeof client.getAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getAccountHolder.post>[0]
        options?: Parameters<typeof client.getAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getAccountHolder.post>[0]
            options?: Parameters<typeof client.getAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTaxFormKey() {
  return ['getTaxForm', '/getTaxForm', 'POST'] as const
}

export function usePostGetTaxForm<
  TError = Exclude<Awaited<ReturnType<typeof client.getTaxForm.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getTaxForm.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getTaxForm.post>[0]
      options?: Parameters<typeof client.getTaxForm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTaxFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getTaxForm.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getTaxForm.post>[0]
        options?: Parameters<typeof client.getTaxForm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getTaxForm.post>[0]
            options?: Parameters<typeof client.getTaxForm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getTaxForm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetUploadedDocumentsKey() {
  return ['getUploadedDocuments', '/getUploadedDocuments', 'POST'] as const
}

export function usePostGetUploadedDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.getUploadedDocuments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getUploadedDocuments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getUploadedDocuments.post>[0]
      options?: Parameters<typeof client.getUploadedDocuments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetUploadedDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getUploadedDocuments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getUploadedDocuments.post>[0]
        options?: Parameters<typeof client.getUploadedDocuments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getUploadedDocuments.post>[0]
            options?: Parameters<typeof client.getUploadedDocuments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getUploadedDocuments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSuspendAccountHolderKey() {
  return ['suspendAccountHolder', '/suspendAccountHolder', 'POST'] as const
}

export function usePostSuspendAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.suspendAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.suspendAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suspendAccountHolder.post>[0]
      options?: Parameters<typeof client.suspendAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuspendAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.suspendAccountHolder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suspendAccountHolder.post>[0]
        options?: Parameters<typeof client.suspendAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suspendAccountHolder.post>[0]
            options?: Parameters<typeof client.suspendAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.suspendAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUnSuspendAccountHolderKey() {
  return ['unSuspendAccountHolder', '/unSuspendAccountHolder', 'POST'] as const
}

export function usePostUnSuspendAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unSuspendAccountHolder.post>[0]
      options?: Parameters<typeof client.unSuspendAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnSuspendAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.unSuspendAccountHolder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unSuspendAccountHolder.post>[0]
        options?: Parameters<typeof client.unSuspendAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unSuspendAccountHolder.post>[0]
            options?: Parameters<typeof client.unSuspendAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unSuspendAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAccountKey() {
  return ['updateAccount', '/updateAccount', 'POST'] as const
}

export function usePostUpdateAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateAccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateAccount.post>[0]
      options?: Parameters<typeof client.updateAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateAccount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateAccount.post>[0]
        options?: Parameters<typeof client.updateAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateAccount.post>[0]
            options?: Parameters<typeof client.updateAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAccountHolderKey() {
  return ['updateAccountHolder', '/updateAccountHolder', 'POST'] as const
}

export function usePostUpdateAccountHolder<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.updateAccountHolder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateAccountHolder.post>[0]
      options?: Parameters<typeof client.updateAccountHolder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAccountHolderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.updateAccountHolder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateAccountHolder.post>[0]
        options?: Parameters<typeof client.updateAccountHolder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateAccountHolder.post>[0]
            options?: Parameters<typeof client.updateAccountHolder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateAccountHolder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateAccountHolderStateKey() {
  return ['updateAccountHolderState', '/updateAccountHolderState', 'POST'] as const
}

export function usePostUpdateAccountHolderState<
  TError = Exclude<Awaited<ReturnType<typeof client.updateAccountHolderState.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.updateAccountHolderState.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.updateAccountHolderState.post>[0]
      options?: Parameters<typeof client.updateAccountHolderState.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateAccountHolderStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.updateAccountHolderState.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.updateAccountHolderState.post>[0]
        options?: Parameters<typeof client.updateAccountHolderState.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.updateAccountHolderState.post>[0]
            options?: Parameters<typeof client.updateAccountHolderState.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.updateAccountHolderState.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadDocumentKey() {
  return ['uploadDocument', '/uploadDocument', 'POST'] as const
}

export function usePostUploadDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.uploadDocument.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.uploadDocument.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.uploadDocument.post>[0]
      options?: Parameters<typeof client.uploadDocument.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.uploadDocument.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.uploadDocument.post>[0]
        options?: Parameters<typeof client.uploadDocument.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.uploadDocument.post>[0]
            options?: Parameters<typeof client.uploadDocument.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploadDocument.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
